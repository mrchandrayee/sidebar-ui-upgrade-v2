# Sidebar UI Upgrade V2

Complete runnable reconstruction of the uploaded 13.4-second video.

## Video content reproduced

- Main title: SIDEBAR UI UPGRADE V2
- Subtitle: HTML | CSS | JS
- Two side-by-side layouts: BASIC SIDEBAR UI and PREMIUM SIDEBAR UI
- Brand: SidePanel / Welcome back!
- Navigation: Home, Measure, Analyze, Reduce, Report
- Projects: Solar rollout, Fleet electrifica..., Supplier audit
- Go Pro card, 72% used, Upgrade button
- Profile: Desgin and Code / dc@example.com
- Premium search box with settings icon
- Premium gradient active navigation indicator
- Premium project cards with colored dots and action icons
- Collapsed premium icon rail with quick actions: overview, add, settings, share
- Footer: FOLLOW FOR MORE UI INSPIRATION

## Interactions
- Select navigation items in both sidebars; active state updates.
- Search filters navigation and project rows.
- Basic collapse control previews collapse interaction.
- Premium collapse control shrinks sidebar to icon rail and reveals floating quick actions; expand restores it.
- Quick rail actions, Upgrade, search settings, and profile options show feedback toast.

## Visible source code excerpts
The HTML excerpt retains the visible `.premium-sidebar`, `.sidebar-header`, `.search-box`, `.active-indicator`, `.nav-item`, `.projects-section`, `.project-list`, `.pro-card`, `.profile-card`, and `.floating-actions` structure.
The CSS excerpt retains the visible premium gradient background, border/shadow, collapsed width, translucent search box, gradient active indicator, and floating-actions visibility/transform declarations. The original editor is small; remaining details are reconstructed into complete working files.

## Run locally
No dependencies or build step:
```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Note
This is a front-end UI recreation. Navigation and project actions are demo interactions and do not connect to a real dashboard backend or account system.
