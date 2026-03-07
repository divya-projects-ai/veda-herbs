# Brand Theme and Homepage Specification

## Language Direction
- Primary language: English.
- Tone: confident, premium, clean, wellness-focused.
- Copy style: short headlines, benefit-driven subtext, clear CTAs.

## Rich Color Theme (Green + White Base)
Use green/white as brand base with richer premium accents.

## Color Tokens
- `--color-primary-700: #1B5E20` (deep herbal green)
- `--color-primary-600: #2E7D32` (brand green)
- `--color-primary-400: #66BB6A` (fresh highlight)
- `--color-accent-gold: #C8A24D` (rich premium accent for badges/CTA states)
- `--color-accent-ivory: #F8F6EE` (soft luxurious background)
- `--color-bg: #FFFFFF`
- `--color-surface: #F3FAF2`
- `--color-text-900: #1A1A1A`
- `--color-text-600: #4A4A4A`
- `--color-border: #DDE8DD`

## Global Theme File Structure
Keep theme files separate so color changes can be done centrally later.

- `src/styles/tokens.css`:
  - All CSS variables (colors, spacing, typography, radius, shadows).
- `src/styles/theme.css`:
  - Semantic variable mapping (brand/default/future dark/high-contrast themes).
- `src/styles/global.css`:
  - Base reset and global element styles using semantic variables only.
- `src/styles/components/*.css`:
  - Component styles must consume variables, no hardcoded hex values.

## CSS Variable Rule (Mandatory)
1. All colors must come from CSS variables.
2. No direct hex/rgb/hsl values inside component/page CSS.
3. Theme switching should require changing token values only.
4. Typography sizes should be variable-based and reused across pages.

## Typography
- Headings: `Playfair Display` or `Merriweather` (premium editorial look).
- Body/UI: `Source Sans 3` or `Nunito Sans`.
- Keep consistent type scale across desktop and mobile.

## Standard Font Size Scale
Use these as default standards across the site.

- `--font-size-page-title: 40px` (desktop), `32px` (tablet), `28px` (mobile)
- `--font-size-page-subtitle: 24px` (desktop), `20px` (tablet), `18px` (mobile)
- `--font-size-section-title: 32px` (desktop), `26px` (tablet), `22px` (mobile)
- `--font-size-section-subtitle: 20px` (desktop), `18px` (tablet), `16px` (mobile)
- `--font-size-body: 16px`
- `--font-size-small: 14px`

Suggested line heights:
- Titles: `1.2`
- Subtitles: `1.35`
- Body: `1.6`

## Homepage Slider Requirements
1. 3-5 slides max.
2. Slide content:
   - Headline (max 7 words)
   - Subheadline (max 16 words)
   - Primary CTA (`Shop Now`)
   - Secondary CTA (`Explore Category`)
3. Banner aspect ratios:
   - Desktop: `16:6`
   - Mobile: `4:5`
4. Performance:
   - Use compressed WebP images
   - Lazy load non-first slides
5. Behavior:
   - Auto-rotate every 5 seconds
   - Pause on hover/focus
   - Keyboard accessible controls

## UI Components Style
- Buttons: rounded 10px, medium weight text, strong contrast.
- Cards: white surface, soft border, subtle shadow, clear price emphasis.
- Badges: use accent gold only for premium/highlight labels.
- Icons: line icons with consistent stroke width.

## Accessibility
- Body text contrast ratio minimum 4.5:1.
- Touch targets minimum 44x44 px.
- Clear focus outline on all interactive elements.
