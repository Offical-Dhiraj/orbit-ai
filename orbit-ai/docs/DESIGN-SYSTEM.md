# Orbit AI design system

Target: professional, low-distraction workspace for individuals and small teams. Navigation: public landing → login/register → overview → projects or AI assistant. Desktop: 256px sidebar and sticky topbar; tablet/mobile: collapsible navigation; tables scroll horizontally within their panel. Layout: 4/8px spacing rhythm, 12–16px card radius, visible focus, semantic labels and status text (not color alone).

| Token | Value | Role |
|---|---|---|
| Primary | #4F46E5 | CTA, links |
| Sidebar | #0F172A | Navigation |
| Canvas | #F5F7FB | Background |
| Ink | #172033 | Text |
| Muted | #526179 | Secondary text |
| Border | #DCE3ED | Panels |

Typography: Inter if installed, otherwise system sans-serif. 30px page heading, 20px section heading, 14px body/controls, 12px captions. Reusable `Button`, `Input`, `Panel`, `Notice`, `Brand`, `Shell`, `ProjectForm` and feature components.

## Screen wireframes (equivalent design documentation)
```
Landing:     [Brand]                     [Sign in]
             [Headline + CTA]             [Feature preview]
             [Project card][AI card][Security card]
Login:       [Brand/intro]                [Email][Password][Submit]
Overview:    [Sidebar] [Header / account]
                       [Total] [Active] [Complete]
                       [Recent projects] [AI CTA]
Projects:    [Sidebar] [Projects + New project]
                       [Search][Status][Sort]
                       [Project table + actions][Pagination]
AI:          [Sidebar] [AI Assistant + New chat]
                       [Prompt suggestions / conversation]
                       [Message input + Send]
Mobile:      [Menu][Header][Account]
             [Stacked cards / horizontally scrollable table]
```

Add screenshots from actual application at 1440px, 768px, 390px. Verify keyboard navigation, focus visibility, contrast and usability. These wireframes describe the implemented layout; they are not screenshots or a completed Figma file.
