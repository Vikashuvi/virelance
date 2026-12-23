<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:virelance-design-rules -->

## Virelance Design System Rules (Mandatory)

Read `DESIGN_SYSTEM.md` before creating or editing any UI, page, or component.

1. **Color Palette**:
   - **Purple 600 (`#7C3AED`)** is the primary brand color (with `#6D28D9` for hover/accessible text and `#F5F3FF`/`#EDE9FE` for subtle tints).
   - **White (`#FFFFFF`)** is the primary canvas/background (with `#F7F6FA` for elevated card surfaces).
   - **Black (`#07070A` / `#14121D`)** is used **sparingly** (primarily for typography ink, hairline borders, and isolated contrast elements such as the `#121212`/`#f2f2ef` initial preloader). Do not default to black/dark backgrounds.
   - Do not introduce unapproved brand colors.
2. **No Gradients (Anti-Slop Rule)**:
   - **Strictly forbidden**: `linear-gradient`, `radial-gradient`, `conic-gradient`, `bg-gradient-*`, `bg-linear-*`, and decorative blurred glow blobs (`blur-3xl` orbs).
   - Keep all surfaces flat, crisp, and editorial with solid fills and `1px` hairline borders.
3. **Typography**:
   - **Manrope** (`font-sans`) for all headings (`H1`–`H6`), navigation, buttons, labels, form controls, and metrics.
   - **IM Fell DW Pica** (`font-serif`) for **paratext** (body copy, descriptions, editorial text, pull quotes).
4. **Logo Assets**:
   - Always use the exact traced SVG assets `public/images/virelance-mark.svg` and `public/images/virelance-logo.svg`. Never hand-draw or approximate the `VL` path.
5. **Design System Reference**:
   - Design tokens are defined in `src/app/globals.css` and `src/styles/design-tokens.ts`, with the live showcase at `/design-system`.

<!-- END:virelance-design-rules -->
