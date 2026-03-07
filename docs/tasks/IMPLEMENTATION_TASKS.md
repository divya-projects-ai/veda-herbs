# Implementation Tasks

## Phase 1: Foundation
1. Setup monorepo folders: `frontend/`, `backend/`, `docs/`.
2. Bootstrap React (Vite + TypeScript) and Node.js (Express).
3. Configure MySQL with Prisma.
4. Add ESLint, Prettier, and project lint scripts.
5. Create CI checks for lint and build.

## Phase 2: Commerce Core
1. Build category-wise product listing pages.
2. Build product search page with:
   - Name search
   - Price range filter
   - Category type filter
   - Sorting: price low-high, price high-low, name A-Z, name Z-A
3. Build product details page with share buttons.
4. Implement product variations and dynamic unit selection (kg/g/custom).
5. Implement multiple product images (gallery + variation-specific images).
6. Implement global offer price display on listing and PDP:
   - Show original price (strike-through)
   - Show discounted final price
7. Implement cart and checkout flow.
8. Implement checkout runtime mode from backend settings:
   - `whatsapp_redirect` (initial default after address step)
   - `online_payment`
9. Integrate Stripe checkout with Google Pay support.
10. Add wishlist and account pages.

## Phase 3: Auth and Trust
1. Implement email/password auth.
2. Implement Google login OAuth flow.
3. Add order history and profile management.
4. Build About Us page.
5. Build Contact Us page with fields:
   - Full name
   - Email
   - Mobile number
   - Address
   - Message
6. Add legal and policy pages.

## Phase 4: Traffic and Content
1. Build blog listing page and blog detail template (static first).
2. Publish launch blogs:
   - Moringa powder guide
   - Amla powder guide
3. Add internal links from blog to products.
4. Add article schema and meta tags.
5. Submit sitemap in Google Search Console.

## Phase 5: Engagement Features
1. Add floating WhatsApp chat button site-wide.
2. Add product social sharing:
   - WhatsApp
   - Facebook
   - X/Twitter
3. Add CTA events for analytics tracking.

## Phase 6: Admin
1. Product/category CRUD UI.
2. Dynamic inventory management with configurable units.
3. Variation management (pack size/type/price/stock).
4. Multiple image upload and mapping to products/variations.
5. Contact inquiry management.
6. Offer management:
   - Global offer create/update/enable/disable
   - Product/category-level offer override
7. Coupon management:
   - Code, discount type/value, expiry, min cart value
   - Usage limit (global and per user)
8. Order status and fulfillment updates.
9. Checkout settings management:
   - Toggle `paymentEnabled`
   - Toggle `checkoutMode` (`whatsapp_redirect` / `online_payment`)
10. Blog post management (phase 2 admin feature).

## Definition of Done (Release Candidate)
1. User can browse, add to cart, and purchase products.
2. User can login via Google.
3. Product page supports chat and social sharing.
4. About Us and Contact Us pages are live.
5. Contact submissions are visible in admin panel.
6. Product variations, dynamic units, and multi-image support are working.
7. Frontend shows before-offer and after-offer prices consistently.
8. Coupon can be applied/removed at checkout with correct recalculation.
9. Initial checkout redirects to WhatsApp after address submission.
10. Admin can enable payment and switch checkout mode without redeploy.
11. Stripe checkout and Google Pay flow are working when payment is enabled.
12. Blog pages are live and indexed.
13. GA4 and Search Console tracking are verified.
