# Ali Alali – Immersive Application Page

[![Live](https://img.shields.io/badge/live-ali--bewerbung.manus.space-00e5ff?style=flat-square)](https://ali-bewerbung.manus.space)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=black)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)

![Preview](https://ali-portfoli-btahuppa.manus.space/videos/projects/ali3d-poster.webp)

A full-screen, scroll-driven application page: six cinematic panels (hero, profile, experience, skills, projects, contact) with animated transitions, a cursor glow, a particle background and a navigation rail that tracks the active section.

**Live:** https://ali-bewerbung.manus.space

## Engineering notes

React renders only an empty root node; a vanilla TypeScript module (`buildApp` in [`src/Home.tsx`](src/Home.tsx)) builds the DOM and owns every animation. That decision removes the usual React + GSAP pitfalls: no re-renders fighting timelines, no stale refs, no torn-down tweens.

| Concern | Approach |
| :--- | :--- |
| Panel transitions | All panels are `position: fixed` and stacked. `goTo(n)` fades the incoming panel in with a GSAP timeline, and hides the outgoing one in `onComplete` – so there is never a flash of both panels |
| Animation | GSAP timelines per panel, `power3`/`expo` easings, staggered text reveals |
| Background | CSS gradients per panel plus a lightweight canvas particle field |
| Navigation | Rail with active-section tracking, keyboard and touch friendly |
| Typography | Space Grotesk · DM Sans · Space Mono |

## Source in this repository

```
src/
  Home.tsx    # panel content + buildApp() – DOM builder and GSAP choreography
  App.tsx     # router / theme wiring
  index.css   # design tokens, panel layouts, animations
  index.html  # Vite entry
```

Contact details (phone, street address) have been removed from the public source. Build tooling (Manus/Vite config, UI primitives) is not included.

## Related

- **Portfolio:** https://ali-portfoli-btahuppa.manus.space
- **Secure Azure Workload Lab:** https://github.com/aalali1006-bot/azure-cloud-security-portfolio
- **TaxSecure Portal:** https://github.com/aalali1006-bot/taxsecure-portal
