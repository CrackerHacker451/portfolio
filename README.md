# BunnyBox — Laltesh Chaudhary

Portfolio for [bunnybox.store](https://bunnybox.store).

## V2 homepage

Standalone static website. Open `index.html` in a browser or serve the folder with `python3 -m http.server 8000`.

Deploy the folder as static HTML on your existing host after backing up the original site. No build step, API key, or server is required. GitHub public API requests run in the browser and may be rate-limited or unavailable; the site falls back to verified project links. Project illustrations are schematic UI concepts, not screenshots.

Source descriptions: public README files at https://github.com/CrackerHacker451 for UniLink_v2, UniLinketh, Boostkar-, Forma, NST-Connect and the profile repository. Project capabilities are documented claims, not independent production verification. No private repo details or credentials included. Contact links to the public GitHub profile; add a confirmed professional email/social link if desired.

The repository is now identified. Review and test this branch before deployment.

The previous portfolio remains available at `legacy.html` with its existing `style.css` and `app.js`; the V2 homepage links to it. Production hosting configuration has not been changed.

## Original portfolio documentation

Modern, dark-themed personal developer portfolio hosted at [bunnybox.store](https://bunnybox.store).

## Features
- **Hero & Interactive Terminal**: Live `zsh`-style command console (`help`, `projects`, `skills`, `education`, `about`, `contact`, `clear`)
- **Dynamic Accent Engine**: Switchable Neon Cyan, Emerald, Purple, and Amber themes persisted via `localStorage`
- **Project Showcase & Filterable Grid**: Bunny AI, Uni Link, Omega Captain, and Newtons-Connect with inspection modals
- **Education & Skills**: B.Tech in CSE (AI & ML) at S-VYASA University / Newton School of Technology, plus categorized skill meters
- **Zero-FOUC Rendering**: Critical CSS inlined in `index.html` alongside `style.css` and `app.js`

## Files
- `index.html` — Markup, semantic sections, modals, and critical CSS
- `style.css` — Dark glassmorphism design system and theme tokens
- `app.js` — Interactive terminal, particle canvas, project modals, filters, and form handlers
