# Virelance Design System

Canonical design system and visual rules for **Virelance** (Digital Marketing Agency).
Live interactive reference: `/design-system` (`src/app/design-system/page.tsx`).

---

## 1. Strict Color Rules

Virelance uses a **White-first, Purple-led** palette with **Black used sparingly**.

### Approved Colors
| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | `--vl-purple-600` | `#7C3AED` | Primary CTAs, active indicators, brand highlights |
| **Primary Hover / Link** | `--vl-purple-700` | `#6D28D9` | Hover state for `#7C3AED` & accessible purple text on white |
| **Purple Tint** | `--vl-purple-50` / `100` | `#F5F3FF` / `#EDE9FE` | Subtle badge fills and soft callout backgrounds |
| **Primary Canvas** | `--vl-white` | `#FFFFFF` | Main page background and reversed text on purple |
| **Elevated Surface** | `--vl-alabaster` | `#F7F6FA` | Cards, panels, and subtle section separation |
| **Primary Ink** | `--vl-ink` | `#14121D` | Headings and primary body copy |
| **Muted Ink** | `--muted-foreground` | `#524E63` | Secondary paratext (WCAG AA ≥ 4.5:1 on white) |
| **Black (Sparing)** | `--vl-black` | `#07070A` | Used sparingly for bold contrast moments (e.g. initial preloader `#121212`/`#f2f2ef`) |

### Forbidden
- **NO GRADIENTS**: Do not use `linear-gradient`, `radial-gradient`, `conic-gradient`, Tailwind `bg-gradient-*` / `bg-linear-*`, or ambient blurred glow orbs (`blur-3xl` decorative blobs).
- **NO DARK-FIRST PAGES**: Do not use black/dark backgrounds as the default page canvas.
- **NO UNAPPROVED ACCENTS**: Stick strictly to `#7C3AED` Purple, `#FFFFFF` White, and sparing Black/Ink.

---

## 2. Typography

Loaded via `next/font/google` in `src/app/layout.tsx`:

- **Primary Font — `Manrope` (`--font-sans`)**
  - **Weights**: `400`, `500`, `600`, `700`, `800`
  - **Use for**: All headings (`H1`–`H6`), navigation links, buttons, badges, form labels/inputs, and KPI numbers.
- **Secondary Font — `IM Fell DW Pica` (`--font-serif`)**
  - **Styles**: `400` Regular & `400` Italic
  - **Use for**: **Paratext** — body paragraphs, descriptions, case study narratives, and editorial pull quotes.

---

## 3. Brand Marks (SVG)

Do **not** recreate or approximate the `VL` mark. Always use the precision-traced vector assets:
- **Monogram (`VL`)**: `public/images/virelance-mark.svg` (`viewBox="0 0 132 79.2"`)
- **Full Lockup (`VL Virelance`)**: `public/images/virelance-logo.svg` (`viewBox="0 0 470 79.2"`)

---

## 4. Layout, Radii & Motion

- **Surfaces**: Solid flat colors with crisp `1px` hairline borders (`--border-subtle`, `--border-strong`).
- **Radii**: `6px` (`sm`), `12px` (`md`), `18px` (`lg`), `9999px` (`pill` for CTAs & tags).
- **Initial Loader**: `VirelancePreloader` (`src/components/VirelancePreloader.tsx`) wraps `{children}` in `src/app/layout.tsx` using the original black-and-white (`#121212` / `#f2f2ef`) gooey preloader style with the `VL` SVG monogram.
