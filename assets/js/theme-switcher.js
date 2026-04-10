/* ============================================
   NexDash - theme-switcher.js
   Theme Switching + Sidebar Toggle + Helpers
   ============================================ */

const NexDash = (() => {

  /* ---- All Available Themes ---- */
  const THEMES = [
    {
      id: 'default',
      name: 'Ocean Blue',
      colors: { top: '#0f172a', left: '#1e293b', right: '#3b82f6' }
    },
    {
      id: 'dark-slate',
      name: 'Dark Slate',
      colors: { top: '#111111', left: '#1a1a1a', right: '#ffffff' }
    },
    {
      id: 'emerald',
      name: 'Emerald',
      colors: { top: '#052e16', left: '#0a3d20', right: '#10b981' }
    },
    {
      id: 'crimson',
      name: 'Crimson',
      colors: { top: '#1a0000', left: '#2d0000', right: '#ef4444' }
    },
    {
      id: 'purple-haze',
      name: 'Purple',
      colors: { top: '#0d0520', left: '#160b30', right: '#8b5cf6' }
    },
    {
      id: 'cyberpunk',
      name: 'Cyberpunk',
      colors: { top: '#0a0a0a', left: '#111118', right: '#f0ff00' }
    },
    {
      id: 'coffee',
      name: 'Coffee',
      colors: { top: '#1c1007', left: '#2a1a0a', right: '#c47e2a' }
    },
    {
      id: 'rose-gold',
      name: 'Rose Gold',
      colors: { top: '#fdf2f4', left: '#f5d0d8', right: '#c9627a' }
    },
    {
      id: 'monochrome',
      name: 'Mono',
      colors: { top: '#000000', left: '#141414', right: '#ffffff' }
    },
    {
      id: 'arctic',
      name: 'Arctic',
      colors: { top: '#f0f6ff', left: '#ddeaf8', right: '#1d6fca' }
    },
    {
      id: 'sunset',
      name: 'Sunset',
      colors: { top: '#1a0a00', left: '#2a1200', right: '#f97316' }
    },
    {
      id: 'matrix',
      name: 'Matrix',
      colors: { top: '#000d00', left: '#001a00', right: '#00ff41' }
    }
  ];

  /* ---- State ---- */
  let currentTheme = localStorage.getItem('nexdash-theme') || 'default';
  let sidebarOpen = false;
  let modalOpen = false;

  /* ============================================
     THEME FUNCTIONS
     ============================================ */

  function applyTheme(themeId) {
    const html = document.documentElement;
    if (themeId === 'default') {
      html.removeAttribute('data-theme');
    } else {
      html.setAttribute('data-theme', themeId);
    }
    currentTheme = themeId;
    localStorage.setItem('nexdash-theme', themeId);
    updateActiveSwatches();
    updateThemeBtnLabel();
  }

  function updateActiveSwatches() {
    document.querySelectorAll('.theme-swatch').forEach(swatch => {
      swatch.classList.toggle('active', swatch.dataset.theme === currentTheme);
    });
  }

  function updateThemeBtnLabel() {
    const theme = THEMES.find(t => t.id === currentTheme);
    const labels = document.querySelectorAll('.theme-btn-label');
    labels.forEach(el => {
      el.textContent = theme ? theme.name : 'Theme';
    });
  }

  function buildThemePicker() {
    const grid = document.querySelector('.theme-grid');
    if (!grid) return;

    grid.innerHTML = '';

    THEMES.forEach(theme => {
      const swatch = document.createElement('div');
      swatch.className = 'theme-swatch' + (theme.id === currentTheme ? ' active' : '');
      swatch.dataset.theme = theme.id;
      swatch.title = theme.name;

      swatch.innerHTML = `
        <div class="swatch-preview">
          <div class="swatch-top" style="background:${theme.colors.top}"></div>
          <div class="swatch-bottom">
            <div class="swatch-bottom-left" style="background:${theme.colors.left}"></div>
            <div class="swatch-bottom-right" style="background:${theme.colors.right}"></div>
          </div>
        </div>
        <span class="swatch-label">${theme.name}</span>
      `;

      swatch.addEventListener('click', () => {
        applyTheme(theme.id);
      });

      grid.appendChild(swatch);
    });
  }

  /* ============================================
     MODAL FUNCTIONS
     ============================================ */

  function openModal() {
    const overlay = document.querySelector('.modal-overlay');
    if (!overlay) return;
    overlay.classList.add('open');
    modalOpen = true;
  }

  function closeModal() {
    const overlay = document.querySelector('.modal-overlay');
    if (!overlay) return;
    overlay.classList.remove('open');
    modalOpen = false;
  }

  function toggleModal() {
    modalOpen ? closeModal() : openModal();
  }

  /* ============================================
     SIDEBAR FUNCTIONS
     ============================================ */

  function openSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    sidebarOpen = true;
  }

  function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
    sidebarOpen = false;
  }

  function toggleSidebar() {
    sidebarOpen ? closeSidebar() : openSidebar();
  }

  /* ============================================
     ACTIVE NAV ITEM
     ============================================ */

  function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-item[href]').forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === currentPage);
    });
  }

  /* ============================================
     DROPDOWN MENUS
     ============================================ */

  function initDropdowns() {
    document.querySelectorAll('[data-dropdown]').forEach(trigger => {
      const targetId = trigger.dataset.dropdown;
      const target = document.getElementById(targetId);
      if (!target) return;

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = target.classList.contains('open');
        // Close all dropdowns first
        document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
        if (!isOpen) target.classList.add('open');
      });
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
    });
  }

  /* ============================================
     TOOLTIPS (simple title-based)
     ============================================ */

  function initTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(el => {
      el.addEventListener('mouseenter', showTooltip);
      el.addEventListener('mouseleave', hideTooltip);
    });
  }

  function showTooltip(e) {
    const text = e.currentTarget.dataset.tooltip;
    if (!text) return;

    const tip = document.createElement('div');
    tip.className = 'nexdash-tooltip';
    tip.textContent = text;
    tip.style.cssText = `
      position:fixed;
      background:var(--bg-card);
      color:var(--text-primary);
      border:1px solid var(--border);
      padding:5px 10px;
      border-radius:6px;
      font-size:0.75rem;
      font-family:var(--font-main);
      white-space:nowrap;
      z-index:9999;
      pointer-events:none;
      box-shadow:var(--shadow-sm);
    `;
    document.body.appendChild(tip);

    const rect = e.currentTarget.getBoundingClientRect();
    tip.style.left = rect.left + rect.width / 2 - tip.offsetWidth / 2 + 'px';
    tip.style.top = rect.top - tip.offsetHeight - 6 + 'px';

    e.currentTarget._tooltip = tip;
  }

  function hideTooltip(e) {
    if (e.currentTarget._tooltip) {
      e.currentTarget._tooltip.remove();
      e.currentTarget._tooltip = null;
    }
  }

  /* ============================================
     RIPPLE EFFECT ON BUTTONS
     ============================================ */

  function initRipple() {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
          position:absolute;
          width:${size}px;
          height:${size}px;
          left:${e.clientX - rect.left - size/2}px;
          top:${e.clientY - rect.top - size/2}px;
          background:rgba(255,255,255,0.2);
          border-radius:50%;
          transform:scale(0);
          animation:ripple 0.5s linear;
          pointer-events:none;
        `;
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 500);
      });
    });

    // Inject ripple keyframes once
    if (!document.getElementById('ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.textContent = `@keyframes ripple{to{transform:scale(4);opacity:0}}`;
      document.head.appendChild(style);
    }
  }

  /* ============================================
     STAT COUNTER ANIMATION
     ============================================ */

  function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
      const duration = 1200;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = (target * eased).toFixed(decimals);
        el.textContent = prefix + Number(value).toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
    });
  }

  /* ============================================
     INTERSECTION OBSERVER (animate on scroll)
     ============================================ */

  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
  }

  /* ============================================
     NOTIFICATION TOAST
     ============================================ */

  function showToast(message, type = 'info', duration = 3500) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.cssText = `
        position:fixed;
        bottom:24px;
        right:24px;
        z-index:9999;
        display:flex;
        flex-direction:column;
        gap:8px;
        max-width:320px;
        width:calc(100% - 48px);
      `;
      document.body.appendChild(container);
    }

    const icons = { info: '💬', success: '✅', warning: '⚠️', danger: '❌' };
    const colors = {
      info: 'var(--info)',
      success: 'var(--success)',
      warning: 'var(--warning)',
      danger: 'var(--danger)'
    };

    const toast = document.createElement('div');
    toast.style.cssText = `
      background:var(--bg-card);
      border:1px solid var(--border);
      border-left:3px solid ${colors[type]};
      border-radius:var(--radius-sm);
      padding:12px 16px;
      display:flex;
      align-items:center;
      gap:10px;
      font-family:var(--font-main);
      font-size:0.85rem;
      color:var(--text-primary);
      box-shadow:var(--shadow);
      transform:translateX(100%);
      transition:transform 0.3s cubic-bezier(0.4,0,0.2,1);
      cursor:pointer;
    `;
    toast.innerHTML = `<span>${icons[type]}</span><span style="flex:1">${message}</span>`;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.transform = 'translateX(0)';
    });

    const dismiss = () => {
      toast.style.transform = 'translateX(120%)';
      setTimeout(() => toast.remove(), 300);
    };

    toast.addEventListener('click', dismiss);
    setTimeout(dismiss, duration);
  }

  /* ============================================
     RESPONSIVE SEARCH TOGGLE (mobile)
     ============================================ */

  function initMobileSearch() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchBar = document.querySelector('.search-bar');
    if (!searchToggle || !searchBar) return;

    searchToggle.addEventListener('click', () => {
      searchBar.classList.toggle('mobile-visible');
      if (searchBar.classList.contains('mobile-visible')) {
        searchBar.querySelector('input')?.focus();
      }
    });
  }

  /* ============================================
     KEYBOARD SHORTCUTS
     ============================================ */

  function initKeyboard() {
    document.addEventListener('keydown', (e) => {
      // Escape closes modal and sidebar
      if (e.key === 'Escape') {
        if (modalOpen) closeModal();
        if (sidebarOpen) closeSidebar();
      }
      // Ctrl/Cmd + K = focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const input = document.querySelector('.search-bar input');
        if (input) input.focus();
      }
    });
  }

  /* ============================================
     BIND ALL EVENT LISTENERS
     ============================================ */

  function bindEvents() {
    // Theme toggle button(s)
    document.querySelectorAll('.theme-btn, [data-action="toggle-theme"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleModal();
      });
    });

    // Modal overlay click (outside picker = close)
    const overlay = document.querySelector('.modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
      });
    }

    // Mobile menu toggle
    document.querySelectorAll('.menu-toggle, [data-action="toggle-sidebar"]').forEach(btn => {
      btn.addEventListener('click', toggleSidebar);
    });

    // Sidebar overlay click
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    if (sidebarOverlay) {
      sidebarOverlay.addEventListener('click', closeSidebar);
    }

    // Close sidebar on nav item click (mobile)
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        if (window.innerWidth <= 768) closeSidebar();
      });
    });

    // Window resize — auto-close sidebar on desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && sidebarOpen) {
        closeSidebar();
      }
    });
  }

  /* ============================================
     INIT
     ============================================ */

  function init() {
    // Apply saved theme immediately (already run inline in HTML too)
    applyTheme(currentTheme);

    // Build theme picker swatches
    buildThemePicker();

    // Set active nav link
    setActiveNav();

    // Bind all event handlers
    bindEvents();

    // UI enhancements
    initDropdowns();
    initTooltips();
    initRipple();
    initScrollAnimations();
    initKeyboard();
    initMobileSearch();

    // Animate stat counters (with small delay for page load)
    setTimeout(animateCounters, 200);

    // Add scroll animation CSS once
    if (!document.getElementById('scroll-anim-style')) {
      const style = document.createElement('style');
      style.id = 'scroll-anim-style';
      style.textContent = `
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }
        .animate-on-scroll.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `;
      document.head.appendChild(style);
    }
  }

  /* ---- Public API ---- */
  return {
    init,
    applyTheme,
    toggleModal,
    openModal,
    closeModal,
    toggleSidebar,
    openSidebar,
    closeSidebar,
    showToast,
    animateCounters,
    THEMES,
    getCurrentTheme: () => currentTheme
  };

})();

/* ============================================
   AUTO-INIT on DOM Ready
   ============================================ */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', NexDash.init);
} else {
  NexDash.init();
}