# UI/UX Design Documentation — Iriskredx

## 1. Design Philosophy and Principles
Iriskredx uses a calm, high-contrast organic palette paired with glassmorphic cards and focused data visualizations to reduce cognitive load during complex credit underwriting workflows.

## 2. Colour Palette and Typography
Defined in `src/index.css` using Tailwind CSS v4 `@theme`:

| Token | Hex | Usage |
|---|---|---|
| `--color-sage-bg` | `#E5E9DE` | Primary application background |
| `--color-forest-text` | `#1D4128` | Primary text, headings, primary button background |
| `--color-moss-accent` | `#869E2F` | Active accents, hover borders, loaders |
| `--color-olive-detail` | `#5F6F50` | Secondary/detail text |

- **Documentation Identity Palette:** Silver (`#C0C0C0`), Gold (`#C9A227`, `#D4AF77`), and Charcoal (`#414A4C`) for project banners and badges.
- **Typography:** `"Inter", ui-sans-serif, system-ui, sans-serif` with `antialiased` rendering.

## 3. Spacing, Sizing, and Layout System
- Main protected container: `p-6 md:p-12 max-w-7xl mx-auto w-full` (`src/App.tsx`).
- Reusable utility classes in `src/index.css`:
  - `.card-sage`: `bg-white/40 backdrop-blur-sm border border-forest-text/10 rounded-2xl p-6 transition-all hover:border-moss-accent/30`
  - `.btn-primary`: `bg-forest-text text-sage-bg px-6 py-3 rounded-xl font-medium transition-all hover:opacity-90 active:scale-95`
  - `.btn-secondary`: `border border-forest-text text-forest-text px-6 py-3 rounded-xl font-medium transition-all hover:bg-forest-text hover:text-sage-bg`

## 4. Component Design and Navigation
- **Navigation:** `SpotlightNavbar.tsx`, `CommandPalette.tsx`, and `GuidedTour.tsx` in `src/components/shared/`.
- **Domain Modules:** `dashboard/`, `decision/`, `modules/`, `portfolio/`, `risk/`, and `shared/`.
- **3D & Motion:** `@react-three/fiber`, `@react-three/drei`, `three`, and `motion` for interactive visual elements.

## 5. Known UI/UX Limitations
- No dedicated dark mode theme toggle is implemented; the UI uses the fixed `--color-sage-bg` theme.
- No automated visual regression or accessibility (a11y) audit suite is configured.

## 6. Related Documents
- [README.md](README.md) | [PRD.md](PRD.md) | [USER_FLOW.md](USER_FLOW.md)
