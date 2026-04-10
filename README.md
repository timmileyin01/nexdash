# NexDash — Multi-Theme HTML Dashboard

![NexDash Banner](https://img.shields.io/badge/NexDash-v1.0.0-3b82f6?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0zIDNoN3Y3SDN6bTExIDBoN3Y3aC03em0tMTEgMTFoN3Y3SDN6bTExIDBoN3Y3aC03eiIvPjwvc3ZnPg==)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)

> A fully responsive, multi-theme admin dashboard built with pure HTML, CSS and Vanilla JavaScript. No frameworks, no build tools — just open and go.

---

## ✨ Live Preview

Open `index.html` in your browser or use VS Code Live Server. No installation needed.

---

## 📸 Pages

| Page | Description |
|------|-------------|
| `index.html` | Main dashboard — stats, charts, activity feed |
| `charts.html` | 8 interactive Chart.js visualisations |
| `tables.html` | Searchable, sortable, paginated data tables |
| `login.html` | Login with validation & demo credentials |
| `register.html` | 3-step signup with password strength meter |
| `404.html` | Animated error page with auto-redirect |
| `profile.html` | User profile with inline editing & heatmap |
| `settings.html` | 6-tab settings — security, billing, themes & more |

---

## 🎨 Themes (12 included)

Switch themes from any page — your choice is saved automatically via `localStorage`.

| Theme | Style |
|-------|-------|
| 🌊 Ocean Blue | Dark navy with blue accents *(default)* |
| 🪨 Dark Slate | Neutral dark with white accents |
| 🌿 Emerald | Deep forest green |
| 🩸 Crimson | Dark red with orange accents |
| 🔮 Purple Haze | Deep purple with pink accents |
| ⚡ Cyberpunk | Pitch black with neon yellow |
| ☕ Coffee | Warm dark brown tones |
| 🌸 Rose Gold | Light luxury — pink and gold |
| ⬛ Monochrome | Pure black and white |
| 🧊 Arctic | Light ice blue |
| 🌅 Sunset | Dark warm orange |
| 💻 Matrix | Terminal green on black |

---

## 🗂️ Project Structure

```
nexdash/
├── index.html           # Dashboard home
├── charts.html          # Charts & analytics
├── tables.html          # Data tables
├── login.html           # Login page
├── register.html        # Registration (3-step)
├── 404.html             # Error page
├── profile.html         # User profile
├── settings.html        # Settings panel
├── README.md
└── assets/
    ├── css/
    │   └── themes.css          # All 12 themes + layout system
    └── js/
        └── theme-switcher.js   # Theme engine + UI helpers
```

---

## 🚀 Quick Start

### Option 1 — Open directly
```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/nexdash.git

# Open in browser
cd nexdash
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

### Option 2 — VS Code Live Server (recommended)
1. Open the `nexdash/` folder in VS Code
2. Install the **Live Server** extension by Ritwick Dey
3. Right-click `index.html` → **Open with Live Server**

### Option 3 — Any local server
```bash
# Python
python -m http.server 3000

# Node.js (npx)
npx serve .

# PHP
php -S localhost:3000
```

Then visit `http://localhost:3000`

---

## 🧩 Features

### Layout & Navigation
- ✅ Fixed sidebar with collapsible mobile drawer
- ✅ Sticky topbar with search, notifications and user menu
- ✅ Active nav state synced to current page
- ✅ Fully responsive — desktop, tablet, mobile (480px+)
- ✅ Keyboard shortcut: `Ctrl+K` focuses search, `Esc` closes modals

### Theme System
- ✅ 12 themes powered entirely by CSS custom properties
- ✅ One-click switching with instant visual update
- ✅ Theme persists across all pages via `localStorage`
- ✅ Theme picker modal with colour preview swatches

### Dashboard (`index.html`)
- ✅ Animated number counters on stat cards
- ✅ Sparkline mini-charts inside stat cards
- ✅ Revenue line chart (Monthly / Weekly toggle)
- ✅ Traffic sources doughnut chart
- ✅ Recent activity feed
- ✅ Performance KPI list
- ✅ Top products with revenue bars
- ✅ Goal progress bars
- ✅ Server status with live-looking metrics

### Charts (`charts.html`)
- ✅ Multi-line chart with range toggle (12M / 6M / 3M)
- ✅ Grouped / Stacked bar chart toggle
- ✅ Radar chart with dataset toggle
- ✅ Polar area chart
- ✅ Bubble chart
- ✅ Scatter plot
- ✅ Horizontal bar with sort direction toggle
- ✅ Doughnut with centre stat label
- ✅ All charts re-colour automatically with theme changes

### Tables (`tables.html`)
- ✅ Live search (name + email)
- ✅ Multi-filter (status + role)
- ✅ Click-to-sort on all columns (asc/desc)
- ✅ Bulk selection with select-all checkbox
- ✅ Bulk actions: Activate / Deactivate / Delete
- ✅ Add User modal with validation
- ✅ Edit User modal (pre-filled)
- ✅ Delete confirmation modal
- ✅ Pagination (8 per page) with smart page range
- ✅ CSV export of filtered data
- ✅ Orders table with payment method icons

### Auth Pages
- ✅ Login with field validation, shake animation & demo credentials
- ✅ 3-step registration wizard
- ✅ Password strength meter (4 levels + requirement checklist)
- ✅ Plan selection cards (Free / Pro / Team)
- ✅ Success screen after registration
- ✅ 404 with glitch animation, particles and auto-redirect countdown

### Profile (`profile.html`)
- ✅ Gradient cover banner + avatar with upload overlay
- ✅ Animated follower / revenue counters
- ✅ Click-to-edit inline fields
- ✅ GitHub-style activity heatmap
- ✅ Skill proficiency radar chart
- ✅ Achievements badge grid
- ✅ Active sessions list with revoke

### Settings (`settings.html`)
- ✅ 6 tabs: General, Security, Notifications, Appearance, Integrations, Billing
- ✅ Password change form
- ✅ 2FA setup with 6-digit input
- ✅ Login history table
- ✅ Per-category notification toggles
- ✅ Live theme tiles (same as theme picker)
- ✅ Font size selector
- ✅ Connected integrations (Slack, Jira, Stripe…)
- ✅ Billing — plan comparison, invoice history, danger zone

### JavaScript Utilities (`NexDash` global)
```javascript
NexDash.showToast('Message', 'success')   // success | info | warning | danger
NexDash.applyTheme('cyberpunk')           // Apply any theme by id
NexDash.toggleSidebar()                   // Open/close mobile sidebar
NexDash.animateCounters()                 // Re-run number counter animations
NexDash.getCurrentTheme()                 // Returns active theme id string
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure |
| CSS3 Custom Properties | Theming system |
| Vanilla JavaScript (ES6+) | Interactivity & state |
| [Chart.js 4.4](https://www.chartjs.org/) | All charts |
| [Font Awesome 6.5](https://fontawesome.com/) | Icons |
| [Google Fonts](https://fonts.google.com/) | DM Sans, Space Mono, Sora |

**Zero dependencies** — no npm, no build step, no bundler required.

---

## 🎨 Customising Themes

All themes live in `assets/css/themes.css`. To add a new theme:

```css
[data-theme="my-theme"] {
  --bg-primary:    #0a0a0a;
  --bg-secondary:  #111111;
  --bg-card:       #161616;
  --bg-hover:      #1e1e1e;
  --sidebar-bg:    #060606;

  --text-primary:  #f0f0f0;
  --text-secondary:#a0a0a0;
  --text-muted:    #606060;

  --accent:        #ff6b35;
  --accent-hover:  #e55a25;
  --accent-soft:   rgba(255,107,53,0.12);
  --accent-2:      #ffd166;

  --border:        #2a2a2a;

  --chart-1: #ff6b35;
  --chart-2: #ffd166;
  --chart-3: #06d6a0;
  --chart-4: #118ab2;
  --chart-5: #ef476f;
}
```

Then register it in `theme-switcher.js` inside the `THEMES` array:

```javascript
{
  id: 'my-theme',
  name: 'My Theme',
  colors: { top: '#0a0a0a', left: '#161616', right: '#ff6b35' }
}
```

That's it — it will automatically appear in the theme picker on every page.

---

## 📱 Responsive Breakpoints

| Breakpoint | Behaviour |
|------------|-----------|
| `> 1024px` | Full sidebar + all grid columns |
| `≤ 1024px` | Narrower sidebar, 2-col stat grid |
| `≤ 768px` | Sidebar collapses to slide-in drawer with overlay |
| `≤ 480px` | Single-column layout, compact padding |

---


## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork this repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

### Ideas for contributions
- [ ] Dark/light mode toggle shortcut
- [ ] More themes (Solarized, Nord, Catppuccin…)
- [ ] Kanban / tasks page
- [ ] Calendar page
- [ ] Notifications panel page
- [ ] Chart export to PNG/SVG
- [ ] Print-friendly stylesheet

---

## 📄 License

This project is licensed under the **MIT License** — you're free to use it in personal and commercial projects.

```
MIT License

Copyright (c) 2026 NexDash

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 🙏 Credits

- Charts powered by [Chart.js](https://www.chartjs.org/)
- Icons by [Font Awesome](https://fontawesome.com/)
- Fonts by [Google Fonts](https://fonts.google.com/)

---

<div align="center">
  <sub>Star ⭐ the repo if you found it useful!</sub>
</div>