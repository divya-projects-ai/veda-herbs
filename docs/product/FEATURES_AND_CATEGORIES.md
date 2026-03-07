# Features and Categories

## Product Goals
- Sell herbal powders and related wellness products through a clear, mobile-friendly buying flow.
- Support repeat purchases with wishlist, account history, and fast checkout.
- Keep content and interface English-first, with future multilingual readiness.

## Must-Have Features (MVP)
1. Home page hero slider with promotional banners.
2. Category-wise product listing with filters and sorting.
3. Product detail page with images, ingredients, usage, benefits, and caution notes.
4. Cart and checkout with address, shipping method, and payment.
5. Payment gateway integration:
   - Stripe
   - Google Pay (via Stripe Payment Request where supported)
   - Backend toggle to show/hide payment options on checkout
6. Wishlist for logged-in users and guest local storage fallback.
7. WhatsApp chat support widget (floating button + prefilled message templates).
8. About Us page (brand story, sourcing, quality promise, certifications).
9. Contact Us page with form fields:
   - Full name
   - Email
   - Mobile number
   - Address
   - Message
10. Admin panel:
   - Product CRUD
   - Category CRUD
   - Inventory update with dynamic unit support (`kg`, `g`, `mg`, `lb`, custom unit)
   - Product variations (size/pack/type/price per variation)
   - Multiple product images per product and per variation
   - Offer management (global and product/category level offers)
   - Coupon management (create, activate/deactivate, expiry, usage limits)
   - Checkout settings toggle:
     - `paymentEnabled` (show payment methods or not)
     - `checkoutMode` (`whatsapp_redirect` or `online_payment`)
   - Order status management
11. Social sharing from product page:
   - WhatsApp
   - Facebook
   - X/Twitter (optional)
12. Product search and filter page:
   - Search by product name
   - Filter by price range
   - Filter by category type
   - Sort by price: low to high, high to low
   - Sort by name: A-Z, Z-A
   - Search autocomplete suggestions
13. Authentication:
   - Email/password
   - Google login (OAuth)
   - Password reset flow
14. Blog module for SEO traffic:
   - Static blog pages for launch
   - Category/tag support
   - Related-product linking from blog to PDP

## Pricing, Offer, and Coupon Behavior
1. Product/listing cards must show:
   - Original price (before offer) with strike-through
   - Final offer price (after discount)
   - Offer badge with discount text (for example `20% OFF`)
2. Global offer support:
   - Admin can enable one global offer applied across eligible products.
   - Product-level or category-level offer can override global offer when configured.
3. Coupon support at checkout:
   - User can enter coupon code on checkout page.
   - Apply, validate, and remove coupon in real time.
   - Show discount amount and updated payable total.
4. Validation rules:
   - Coupon expiry date
   - Minimum cart value
   - Max uses per user / total uses
   - Coupon active status

## Checkout Flow Behavior
1. After user enters address on checkout, proceed based on backend setting:
   - If `checkoutMode=whatsapp_redirect`: redirect user to WhatsApp chat with prefilled order summary.
   - If `checkoutMode=online_payment`: show payment methods (Stripe/Google Pay) when `paymentEnabled=true`.
2. If `paymentEnabled=false`, payment section must stay hidden on frontend.
3. WhatsApp prefilled message should include:
   - Customer name
   - Mobile number
   - Delivery address
   - Products, quantity, and total

## Phase 2 Features
1. Multi-language support (i18n architecture ready from day one).
2. Subscription or recurring orders for daily-use powders.
3. Product bundles and cross-sell recommendations.
4. Review and rating system with moderation.
5. Coupon and loyalty points engine.
6. Dynamic CMS-style blog publishing workflow.

## Recommended Product Categories
1. Single Herb Powders
2. Blended Formulas
3. Capsules and Tablets
4. Immunity and Wellness
5. Digestion and Gut Health
6. Skin and Hair Care
7. Weight Management
8. Women Wellness
9. Men Wellness
10. Starter Kits and Combos

## Homepage Section Order
1. Hero Slider (3-5 slides)
2. Shop by Category
3. Best Sellers
4. New Arrivals
5. Benefits/Why Choose Us
6. About Brand Preview (link to About Us)
7. Testimonials
8. Latest Blogs (SEO section)
9. WhatsApp Help CTA strip
10. Footer with trust, policies, and Contact Us link

## Contact Form Behavior
1. Validate required fields and email/mobile format.
2. Store submissions in DB and show in admin inquiry panel.
3. Send confirmation message to user and alert email to admin.

## Product Search Page Behavior
1. Debounced text search for product name.
2. Price filter with min/max range and quick presets.
3. Category type as multi-select checkboxes.
4. Sorting options:
   - Price low to high
   - Price high to low
   - Name A-Z
   - Name Z-A
5. Keep filter/sort state in URL query params for shareable links.
