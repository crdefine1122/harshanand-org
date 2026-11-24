---
name: Aland Civic Editorial
colors:
  surface: '#fff8f5'
  surface-dim: '#e0d8d5'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf2ee'
  surface-container: '#f4ece8'
  surface-container-high: '#eee7e3'
  surface-container-highest: '#e9e1dd'
  on-surface: '#1e1b19'
  on-surface-variant: '#5c403e'
  inverse-surface: '#33302d'
  inverse-on-surface: '#f7efeb'
  outline: '#906f6d'
  outline-variant: '#e5bdba'
  surface-tint: '#bd0d24'
  primary: '#9c0019'
  on-primary: '#ffffff'
  primary-container: '#c51628'
  on-primary-container: '#ffd8d5'
  inverse-primary: '#ffb3af'
  secondary: '#795900'
  on-secondary: '#ffffff'
  secondary-container: '#ffc329'
  on-secondary-container: '#6f5100'
  tertiary: '#853108'
  on-tertiary: '#ffffff'
  tertiary-container: '#a4481f'
  on-tertiary-container: '#ffd9cb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad7'
  primary-fixed-dim: '#ffb3af'
  on-primary-fixed: '#410005'
  on-primary-fixed-variant: '#930017'
  secondary-fixed: '#ffdf9f'
  secondary-fixed-dim: '#f9bd22'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5c4300'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb599'
  on-tertiary-fixed: '#370e00'
  on-tertiary-fixed-variant: '#7e2c03'
  background: '#fff8f5'
  on-background: '#1e1b19'
  surface-variant: '#e9e1dd'
  canvas-offwhite: '#F4F2EE'
typography:
  display-lg:
    fontFamily: Noto Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 68px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Noto Sans
    fontSize: 34px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Noto Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 50px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Noto Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Noto Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Noto Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
  title-lg:
    fontFamily: Noto Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  title-md:
    fontFamily: Noto Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Noto Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Noto Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  label-lg:
    fontFamily: Noto Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Noto Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system establishes a dignified, modern civic identity for Harshanand Guttedar's public service and constituency platform in Aland, Kalaburagi. It bridges grassroots accessibility with editorial clarity, serving citizens, farmers, youth, and local stakeholders across both Kannada and English.

The visual language combines **Corporate / Modern** structure with **Editorial Minimalism** and selective **Glassmorphism**:
- **Editorial Minimalism:** Generous whitespace, crisp off-white reading surfaces, and clear typographic hierarchy make constituency updates, welfare schemes, and public records effortless to scan.
- **Civic Authority:** Deep crimson red, warm saffron gold, and dark charcoal anchor the brand in regional pride while maintaining high-contrast legibility.
- **Glassmorphism:** Translucent, backdrop-blurred surfaces are reserved for floating navigation bars and hero overlays, keeping photographic storytelling immersive without sacrificing control legibility.

## Colors

The palette preserves the core brand colors while enforcing WCAG AA contrast across light and dark contexts:

- **Primary (`#C51628` — Deep Crimson Red):** Used for primary civic actions, login/portal CTAs, active navigation indicators, and urgent announcements. Pair with `#FFFFFF` text for a contrast ratio exceeding 5.5:1.
- **Secondary (`#FBBF24` — Warm Saffron Gold):** Used for high-visibility hero CTAs, active language toggles, and celebratory or agricultural highlights. Always pair with `#1C1917` (Dark Charcoal) text—never white—to guarantee legibility.
- **Tertiary (`#782800` — Deep Earthy Umber):** Used for warm atmospheric gradients, subtle editorial dividers, and heritage accents.
- **Neutral (`#1C1917` — Dark Charcoal):** Serves as the primary ink color for headlines and body copy on light surfaces, as well as the anchor background for hero sections and footers.
- **Canvas Off-White (`#F4F2EE`):** The default page background, providing a warm, paper-like editorial surface that reduces eye strain compared to stark `#FFFFFF`, while allowing pure `#FFFFFF` cards to stand out cleanly.

## Typography

**Noto Sans** (paired with **Noto Sans Kannada** for Kannada script) replaces generic system fonts to deliver unified, modern proportions across both English and Kannada.

- **Bilingual Harmony:** Generous line heights (`1.45x` to `1.6x` on body text) accommodate Kannada vowel signs and stacked consonant clusters without clipping or crowding.
- **Responsive Scaling:** Display and large headline roles step down to `display-lg-mobile` and `headline-lg-mobile` below `768px` to preserve comfortable reading widths on smartphones.
- **Hierarchy:** Use `700` weight for hero and section headlines, `600` for card titles and navigation labels, and `400` for long-form constituency updates.

## Layout & Spacing

The layout uses a **12-column fluid grid** constrained to a `1280px` maximum container width on desktop, ensuring editorial readability without excessive line lengths.

- **Desktop (`>= 1024px`):** 12 columns with `1.5rem` (`24px`) gutters and `2.5rem` (`40px`) outer section margins. Editorial cards typically span 4 columns (3-up grid) or 6 columns (2-up feature split).
- **Tablet (`768px – 1023px`):** 8 columns with `1.5rem` gutters and `1.5rem` margins. Multi-column grids reflow to 2-up (4 columns each).
- **Mobile (`< 768px`):** 4 columns with `1rem` (`16px`) gutters and `1rem` margins. All cards stack to full-width (4 columns) with `1.5rem` vertical rhythm between sections.

## Elevation & Depth

Visual hierarchy relies on **tonal layers** and **subtle ambient shadows**, reserving **glassmorphism** for floating navigation:

- **Tonal Layering:** Pure white (`#FFFFFF`) cards sit directly on the warm off-white (`#F4F2EE`) canvas, creating natural separation without heavy borders.
- **Ambient Shadows:** Interactive cards and dropdowns use a soft, warm-tinted shadow (`0 8px 24px -4px rgba(28, 25, 23, 0.08)`) that deepens slightly on hover.
- **Glassmorphism:** The top navigation bar and hero secondary pills use a dark translucent fill (`rgba(28, 25, 23, 0.55)`) with `backdrop-filter: blur(12px)` and a `1px solid rgba(255, 255, 255, 0.16)` hairline border.

## Shapes

A **Rounded** shape language (`0.5rem` base radius, `1rem` for `rounded-lg`, `1.5rem` for `rounded-xl`) balances approachable civic warmth with structured editorial precision:
- **Cards & Containers:** Use `1rem` (`rounded-lg`) for standard service cards and `1.5rem` (`rounded-xl`) for featured hero banners.
- **Pill Overrides:** Primary CTAs, the floating navigation bar, and the bilingual language switcher use full pill rounding (`9999px`) to echo the signature silhouette of the constituency portal.
- **Inputs & Controls:** Form fields and checkboxes use `0.5rem` (`rounded`) for crisp alignment inside multi-field citizen forms.

## Components

- **Buttons:**
  - *Primary CTA:* Pill-shaped (`9999px`), `#C51628` background with `#FFFFFF` text (`label-lg`), or `#FBBF24` background with `#1C1917` text on dark hero surfaces.
  - *Secondary / Ghost CTA:* Pill-shaped, translucent dark or `#F4F2EE` fill with a `1px` low-contrast border.
- **Language Switcher:** A pill-shaped segmented control (`#1C1917` translucent track) with `#FBBF24` active pill and `#1C1917` text for toggling between `ಕನ್ನಡ` and `English`.
- **Chips:** `9999px` pill badges in `#F4F2EE` with `#782800` or `#1C1917` text for categorizing schemes (e.g., Agriculture, Education, Infrastructure).
- **Cards:** `#FFFFFF` surface on `#F4F2EE` canvas, `1rem` radius, `1.5rem` (`space-lg`) internal padding, and ambient shadow on hover.
- **Input Fields:** `#FFFFFF` background, `1px solid rgba(28, 25, 23, 0.2)` border, `0.5rem` radius, `1rem` horizontal padding, and `#C51628` focus ring.
- **Checkboxes & Radio Buttons:** `0.25rem` radius for checkboxes, full circle for radios, using `#C51628` for checked states with `#FFFFFF` indicator.
- **Lists:** Clean vertical stacks separated by `1px solid rgba(28, 25, 23, 0.08)` dividers with `1rem` (`space-md`) row padding.