# INIT: React Frontend + Node Backend (MySQL)

## 1. Create Project Layout
```bash
mkdir frontend backend
```

## 2. Initialize Frontend (React + Vite)
```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm install react-router-dom axios zustand
npm install -D eslint prettier @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

## 3. Initialize Backend (Node + Express)
```bash
cd ../backend
npm init -y
npm install express cors dotenv mysql2 prisma @prisma/client jsonwebtoken bcrypt passport passport-google-oauth20 stripe
npm install -D nodemon eslint prettier
npx prisma init
```

## 4. Environment Files
Create:
- `frontend/.env`
- `backend/.env`

Example values:
```env
# frontend/.env
VITE_API_BASE_URL=http://localhost:5000
```

```env
# backend/.env
PORT=5000
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/veda_herbs"
JWT_SECRET=your_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```

## 5. NPM Scripts
Frontend `package.json`:
- `dev`
- `build`
- `lint`
- `format`

Backend `package.json`:
- `dev` -> `nodemon src/server.js`
- `start` -> `node src/server.js`
- `lint`
- `format`

## 6. Initial Frontend Routes
- `/` Home
- `/about`
- `/contact`
- `/products`
- `/products/:slug`
- `/cart`
- `/checkout`
- `/wishlist`
- `/account`
- `/admin`

## 7. Initial Backend Modules
- `auth`
- `products`
- `categories`
- `variations`
- `inventory`
- `cart`
- `orders`
- `payments`
- `checkout_settings`
- `offers`
- `coupons`
- `admin`
- `blogs`
- `seo`
- `chat`
- `contact`

## 8. Google Login (OAuth) Baseline
1. Configure OAuth consent screen in Google Cloud.
2. Add authorized redirect URI:
   - `http://localhost:5000/api/auth/google/callback`
3. Add backend routes:
   - `GET /api/auth/google`
   - `GET /api/auth/google/callback`
4. On successful login, issue JWT/session and redirect to frontend account page.

## 9. Database Baseline (MySQL)
Initial core tables:
1. `users`
2. `products`
3. `categories`
4. `product_variations`
5. `product_images`
6. `inventory_items` (qty + unit)
7. `units` (predefined + custom)
8. `orders`
9. `order_items`
10. `wishlists`
11. `offers`
12. `coupons`
13. `coupon_usages`
14. `checkout_settings`
15. `blogs`
16. `blog_tags`
17. `seo_pages`
18. `chat_leads`
19. `contact_inquiries`

## 10. Payment Baseline (Stripe + Google Pay)
1. Checkout session / payment intent must be created via Stripe backend API.
2. Google Pay should be enabled on frontend via Stripe Payment Request button where supported.
3. Persist payment status using webhook events.
4. Store transaction reference in orders table.
5. Payment UI visibility must read backend `paymentEnabled` setting.
6. Initial launch default:
   - `checkoutMode=whatsapp_redirect`
   - `paymentEnabled=false`
   - Redirect occurs after address step on checkout.

## 11. Checkout Settings API Baseline
1. `GET /api/checkout/settings` for frontend runtime flags.
2. `PUT /api/admin/checkout/settings` for admin to toggle:
   - `paymentEnabled`
   - `checkoutMode`
3. `POST /api/checkout/whatsapp-redirect` to create prefilled message payload/URL.

## 12. Contact Form API Baseline
1. `POST /api/contact` to submit:
   - `fullName`
   - `email`
   - `mobile`
   - `address`
   - `message`
2. `GET /api/admin/contact-inquiries` for admin listing.
3. Add validation and basic rate limiting on contact endpoint.

## 13. Done Criteria for Initialization
1. Frontend runs with `npm run dev`.
2. Backend runs with `npm run dev`.
3. One API health endpoint works (`GET /api/health`).
4. Frontend can call backend base API.
5. Google login route initiates correctly.
6. Prisma migration for MySQL runs successfully.
7. Contact form submission API is working.
8. Variation + unit tables are migrated and seed data exists.
9. Offer and coupon tables are migrated and seed data exists.
10. Stripe checkout initiation endpoint works.
11. Checkout settings API and WhatsApp redirect flow are working.
12. Lint command runs successfully in both apps.
