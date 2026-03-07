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

## Typography
- Headings: `Playfair Display` or `Merriweather` (premium editorial look).
- Body/UI: `Source Sans 3` or `Nunito Sans`.
- Keep consistent type scale across desktop and mobile.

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
