---
name: Nocturne & Nectar
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#f1baa6'
  on-secondary: '#492819'
  secondary-container: '#664030'
  on-secondary-container: '#e2ac98'
  tertiary: '#e0cab9'
  on-tertiary: '#3b2e22'
  tertiary-container: '#c4af9f'
  on-tertiary-container: '#514235'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#ffdbce'
  secondary-fixed-dim: '#f1baa6'
  on-secondary-fixed: '#301307'
  on-secondary-fixed-variant: '#633d2e'
  tertiary-fixed: '#f5decd'
  tertiary-fixed-dim: '#d8c3b2'
  on-tertiary-fixed: '#25190f'
  on-tertiary-fixed-variant: '#534437'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '500'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 38px
    fontWeight: '500'
    lineHeight: 46px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '500'
    lineHeight: 48px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '400'
    lineHeight: 30px
    letterSpacing: 0em
  title-md:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 26px
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.08em
  label-md:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.12em
  price-display:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: 0em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
This design system defines an ultra-luxury digital atelier for artisanal biscuits, single-origin cacao confections, and high-end baked indulgences. The brand delivers a sensory, nocturnal retail experience—merging the quiet restraint of high-fashion editorial houses with the rich, indulgent tactility of master chocolatiers. 

The aesthetic is grounded in **Nocturnal Minimalism with Tactile Precision**. It avoids superficial gloss in favor of velvety matte charcoals, deep obsidian canvases, subtle warm metallic accents, and generous spatial breathing room. The interface should feel like an exclusive tasting salon: deliberate, quiet, sensual, and authoritative. Micro-interactions are viscous, smooth, and weighted, conveying craftsmanship across every interaction tier.

## Colors
The palette is built upon deep noir values and warm earthen undertones, engineered for an immersive dark-mode retail environment.

- **Primary (`#D4AF37`)**: Patina Gold. Applied selectively to primary calls to action, active indicators, and high-value accents. Never overused as a background wash.
- **Secondary (`#704838`)**: Ganache Cocoa. A deep, roasted chocolate tone used for interactive sub-states, subtle focus rings, and secondary badge fills.
- **Tertiary (`#8C7A6B`)**: Praline Smoke. Used for subtle category chips, descriptive meta-tags, and tertiary borders.
- **Neutral Canvas (`#121212`)**: Deep Obsidian. The default canvas background.
- **Surface Elevation Levels**:
  - `surface-base`: `#121212` (Base ground)
  - `surface-container-low`: `#161616` (Card baseline, sub-panels)
  - `surface-container`: `#1A1A1A` (Floating cards, elevated interactive states)
  - `surface-container-high`: `#242424` (Sheet overlays, active modal surfaces)
  - `surface-container-highest`: `#2E2E2E` (Dividers, borders, elevated hover states)
- **Text & Foreground**:
  - `text-primary`: `#F5F5F5` (High-contrast editorial headers and titles)
  - `text-secondary`: `#B8B5B2` (Warm muted secondary prose and prices)
  - `text-muted`: `#9E9E9E` (Metadata, breadcrumbs, specifications)
  - `text-tertiary`: `#666666` (Disabled states, subtle timestamps)

## Typography
Typography creates tension between culinary heritage and modern precision. 

- **Display & Headlines (`Playfair Display`)**: Used for product hero titles, collection headings, flavor descriptions, and pricing highlights. Kerning should be tight, evoking the visual authority of classic print editorials.
- **Body & Functional UI (`Geist`)**: A precise geometric sans-serif calibrated for legibility against dark backgrounds. Used for narrative copy, ingredient breakdowns, nutritional facts, filter drawers, and cart checkout structures.
- **Labels & Micro-copy**: Rendered in uppercase with generous tracking (`0.08em` to `0.12em`) to ground the layout with architectural authority.

## Layout & Spacing
The layout leverages a 12-column grid on desktop screens (1280px+), scaling down to 8 columns on tablet devices (768px - 1024px), and 4 columns on mobile viewport configurations.

- **Canvas Margins**: Generous `3rem` (48px) on desktop to frame the curated biscuit selections like artifacts in an exhibition. Mobile condenses to `1.25rem` (20px) to maximize product photographic real estate.
- **Vertical Rhythm**: Micro components use tight multiples of 4px and 8px (`space-xs` through `space-md`). Macro section transitions deploy dramatic vertical gaps (minimum 64px to 120px) to allow rich imagery and sensorial copy to command focus without visual competition.
- **Product Listings**: Desktop arrangements favor an alternating 2-column or 3-column asymmetric layout, avoiding uniform density to emphasize the individual artisanal value of each creation.

## Elevation & Depth
Depth is communicated through surface brightness stratification and low-contrast ghost outlines rather than aggressive drop shadows.

- **Tonal Layering**: Elevated components step through charcoal values (`#121212` to `#1A1A1A` to `#242424`). Deeper layers represent the background void; active surfaces rise toward warm charcoal.
- **Ghost Borders**: Every elevated card, sheet, and interactive element features a crisp, sub-pixel border: `1px solid rgba(255, 255, 255, 0.07)` on resting states, escalating to `1px solid rgba(212, 175, 55, 0.35)` on hover or active selection.
- **Chiaroscuro Ambient Shadows**: For floating slide-out shopping carts, sensory tasting modals, and context menus, apply extra-diffused, ambient noir occlusion: `box-shadow: 0 20px 48px -12px rgba(0, 0, 0, 0.85), 0 0 1px 1px rgba(255, 255, 255, 0.05)`.
- **Frosted Veil**: Sticky headers and overlay drawers apply a subtle backdrop blur (`backdrop-filter: blur(16px)`) mixed with 80% opacity dark charcoal (`rgba(18, 18, 18, 0.82)`).

## Shapes
The design adopts **Soft Sharpness** (`roundedness: 1`). 

- Default elements (cards, input frames, standard buttons) leverage `0.25rem` (4px) radii.
- Medium containers and modals leverage `rounded-lg` (`0.5rem` / 8px).
- Badges and category tags stay structural with slight softens (`rounded-sm` / 2px to 4px).
- The geometry avoids pill shapes or circular bubbles, preserving an architectural, refined silhouette that reflects precision confectionery packaging.

## Components

### Buttons
- **Primary Action (Add to Bag / Reserve Box)**: High-contrast, tactile elegance. Background in Patina Gold (`#D4AF37`), text in obsidian (`#121212`), font `Geist` semi-bold, uppercase tracking (`0.08em`). Hover effect: subtle gold luminance scale with smooth transition, no heavy vertical translation.
- **Secondary Action (Discover Origin / Flavor Notes)**: Surface container (`#1A1A1A`) with `1px solid rgba(255, 255, 255, 0.12)` border and text in `#F5F5F5`. On hover, the border shifts to `rgba(212, 175, 55, 0.45)`.
- **Text Link Button**: Displayed in `#B8B5B2` with an understated hairline underline positioned 4px below baseline; underline shifts to `#D4AF37` upon hover.

### Product & Indulgence Cards
- **Structure**: Surface `#1A1A1A`, outline `1px solid rgba(255, 255, 255, 0.06)`, padding `space-md`. 
- **Image Container**: Ratio 4:5 or 1:1, dark matte background (`#161616`), biscuit imagery shot in dramatic low-key chiaroscuro lighting. Subtle 1.03x scale on hover with 500ms easing.
- **Content Hierarchy**: 
  - Micro-label category (e.g., "DARK FANTASY BATCH NO. 09") in `label-md` `#9E9E9E`.
  - Biscuit title in `headline-sm` `#F5F5F5`.
  - Tasting profile summary in `body-md` `#8C7A6B`.
  - Price in `price-display` `#D4AF37`.

### Chips & Flavor Selectors
- **Tasting Chips**: Inactive chips have a transparent fill with a muted border (`rgba(255, 255, 255, 0.1)`) and `#B8B5B2` text. Active state utilizes Cocoa Ganache fill (`#704838`) with Patina Gold border (`#D4AF37`) and `#F5F5F5` text.

### Form Inputs & Selectors
- **Input Fields**: Background `#161616`, bottom or surrounding border `1px solid rgba(255, 255, 255, 0.12)`. Active focus transitions to `1px solid #D4AF37` with zero outer glowing rings. Placeholder text in `#666666`.
- **Quantity Adjuster**: Sleek counter encapsulated in a single horizontal unit with soft `4px` corners, matte `#1A1A1A` background, tactile `+` and `−` symbols in subtle gold.

### Selection Controls
- **Checkboxes & Radios**: Custom square/round elements with `#242424` fill and `1px solid rgba(255, 255, 255, 0.15)`. Active indicator filled with `#D4AF37` with an obsidian inner glyph.

### Cart Drawer & Sensory Unboxing Panel
- Slide-over right drawer on `#161616` with a full-height divider `1px solid rgba(255, 255, 255, 0.08)`. Features an interactive "Gift Packaging & Cacao Note" toggle with custom wax-seal themed styling.