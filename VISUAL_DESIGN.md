# Visual Design System (UIKA / DOLORIS Archive)

Inspired by [StarMoe-org/moenotes `VISUAL_DESIGN.md`](https://github.com/StarMoe-org/moenotes/blob/main/VISUAL_DESIGN.md), adapted for a dual-persona fan archive.

## 1. Token-First Styling (Zero `!important`, Zero Hardcoded Colors)
- `src/styles/tokens.css`: Single source of truth for Uika (Daylight Starlight) semantic tokens (`--uika-*`).
- `src/styles/themes.css`: Doloris (Gothic Masquerade) dark theme overrides using the exact same token names.
- `src/styles/global.css`: Global reset, Tailwind v4 import, shared card/surface primitives (`.uika-card`, `.uika-surface`).
- Business components must reference `--uika-*` tokens and never hardcode theme-specific hex colors.

## 2. Navigation & Layout Discipline
- **Single Primary Navigation**: Top sticky `Header` (7 halls + `Ctrl+K` Global Search + 4-language selector + Dual-Persona switch). No duplicate bottom floating Dock.
- **Secondary Navigation**: Page-level tabs inside `PageHeader` for sub-views.
- **Responsive Grids**: Mobile-first (`grid-cols-1` → `sm:grid-cols-2` → `lg:grid-cols-3`), no fixed widths on variable-length localized strings.

## 3. Iconography & Shared Components
- Use clean linear SVG icons from `src/components/shared/Icons.tsx` (`strokeWidth="1.8"`, `currentColor`).
- Avoid using Emoji as UI navigation or status icons.
- Reuse `Modal` and `PageHeader` across all pages so spacing, borders, and focus states stay consistent.
