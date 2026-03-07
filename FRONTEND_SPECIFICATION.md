# FRONTEND_SPECIFICATION.md

## 1. Objective
Build a React-based frontend for Veda Herbs e-commerce with a green/white visual identity, focused on product discovery, smooth checkout, and future internationalization.

## 2. Design Language
- Theme colors:
  - Primary Green: `#2E7D32`
  - Secondary Green: `#66BB6A`
  - White: `#FFFFFF`
  - Light Background: `#F4FBF4`
  - Text Dark: `#1E1E1E`
- Style goals:
  - Clean, natural, wellness-oriented
  - Spacious layout and readable typography
  - High contrast for accessibility

## 3. Core Pages and Features

### 3.1 Home Page
- Hero banner/slider for products and offers
- Category shortcuts
- Featured products
- Testimonials/trust section

### 3.2 Product Listing (Category-wise)
- Category filters and sorting
- Product cards with:
  - Image
  - Name
  - Price
  - Rating (optional)
  - Add to Cart
  - Add to Wishlist
  - Share button (WhatsApp + other social)

### 3.3 Product Detail Page
- Image gallery
- Product description and usage info
- Price and stock status
- Quantity selector
- Add to cart/wishlist/share actions
- Related products

### 3.4 Cart
- List selected items
- Update quantity/remove item
- Price summary (subtotal, discount, shipping, total)
- Proceed to checkout CTA

### 3.5 Checkout
- Address form
- Order summary
- Payment method selection
- Place order flow with confirmation

### 3.6 Payment
- Integrate payment gateway (provider to finalize)
- Handle success/failure states clearly
- Retry/payment status messaging

### 3.7 Wishlist
- Add/remove items
- Move item from wishlist to cart

### 3.8 Admin Panel (Frontend)
- Admin login (role-based)
- Dashboard metrics
- Product CRUD UI
- Category management
- Order management view
- Basic user management view

## 4. Internationalization Readiness
- Keep UI strings centralized
- Prepare `en` as base language
- Add i18n framework later (e.g., react-i18next)

## 5. Social Sharing
- Product share actions:
  - WhatsApp
  - Facebook
  - X/Twitter (optional)
- Share content should include product name, short message, and product URL

## 6. Frontend Architecture
- Suggested structure:
  - `src/components`
  - `src/pages`
  - `src/layouts`
  - `src/features` (cart, wishlist, auth, products)
  - `src/services` (API calls)
  - `src/store` (Redux/Zustand/Context)
  - `src/styles` (theme/tokens)
  - `src/i18n` (future)

## 7. State Management
- Global state for:
  - Auth session
  - Cart
  - Wishlist
  - Filters
- Persist cart/wishlist locally for non-logged-in users

## 8. API Integration Expectations
- Products and categories endpoints
- Auth endpoints
- Cart/order endpoints
- Admin management endpoints
- Payment session/verification endpoints

## 9. UX and Accessibility
- Responsive mobile-first layout
- Keyboard navigability
- Form validation and clear error messages
- Loading/skeleton states
- Toast feedback for cart/wishlist/payment actions

## 10. Performance Considerations
- Image optimization and lazy loading
- Route-level code splitting
- Avoid unnecessary re-renders
- Cache frequently used API responses where suitable

## 11. Acceptance Snapshot
The frontend is acceptable when users can:
1. Browse category-wise products from home/listing pages.
2. View details and add items to cart/wishlist.
3. Checkout and complete payment flow.
4. Share products via WhatsApp/social links.
5. Access admin pages for product and order operations.
6. Experience consistent green/white branding.
