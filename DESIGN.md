# Design

Midnight indigo developer product: blueprint-grid backdrop, raised cards with cursor light.

## Tokens (`tailwind.config.ts`)
- Surfaces: `ink` #070914, `panel` #0e1122, `raised` #181c33, hairlines `line` / `line-strong`
- Text: `fg` #eef0ff, `muted` #9ea6c9
- Accents: violet `accent` #9284ff for actions and selection, `cyan` #3fe0d0 for live data and status, `danger` #ff8ea0
- Type: Geist; Geist Mono for code, numbers and metadata

## Components
- Classes in `app/globals.css`: `btn-*`, `field`, `panel`, `tag`, `link`, `icon-btn`, `shell`
- React primitives in `components/ui`; every public block uses `Section`

## Rules
- Lists get search, filters and sorting through `useListQuery` and `components/ui/Filters`.
- Motion: `rise` on load, `reveal` on scroll. Content is visible without either, and both respect reduced motion.
- Write Tailwind class names in full; names built from variables are removed from the build.
