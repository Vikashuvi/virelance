# Virelance Design System

Canonical design system and visual rules for **Virelance** (Digital Marketing Agency).
Live interactive reference: `/design-system` (`src/app/design-system/page.tsx`).

---

## 1. Strict Color Rules

Virelance uses a **Black-first, Purple-led** palette with **White used for primary ink and crisp contrast**.

### Approved Colors
| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | `--vl-purple-600` | `#7C3AED` | Primary CTAs, active indicators, brand highlights |
| **Primary Hover** | `--vl-purple-700` | `#6D28D9` | Hover state for `#7C3AED` |
| **Purple Text (Dark)** | `--vl-purple-300` | `#C4B5FD` | Accessible purple text on black/dark surfaces |
| **Primary Canvas** | `--vl-black` | `#07070A` | Main page background |
| **Elevated Surface** | `--vl-surface-dark` / `elevated` | `#111116` / `#1A1A23` | Cards, panels, and subtle section separation |
| **Primary Ink** | `--vl-white` | `#FFFFFF` | Headings, primary body copy, and reversed text on purple |
| **Muted Ink** | `--muted-foreground` | `#B2AEC4` | Secondary paratext (WCAG AA ≥ 4.5:1 on black) |

### Forbidden
- **NO GRADIENTS**: Do not use `linear-gradient`, `radial-gradient`, `conic-gradient`, Tailwind `bg-gradient-*` / `bg-linear-*`, or ambient blurred glow orbs (`blur-3xl` decorative blobs).
- **NO LIGHT-FIRST PAGES**: Do not use white/light backgrounds as the default page canvas.
- **NO UNAPPROVED ACCENTS**: Stick strictly to `#7C3AED` Purple, `#07070A` Black, and `#FFFFFF` White.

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
