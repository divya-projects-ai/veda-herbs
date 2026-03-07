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
npm install express cors dotenv mysql2 prisma @prisma/client jsonwebtoken bcrypt passport passport-google-oauth20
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
PAYMENT_PROVIDER_KEY=your_key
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
- `cart`
- `orders`
- `payments`
- `admin`
- `blogs`
- `seo`
- `chat`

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
4. `orders`
5. `order_items`
6. `wishlists`
7. `blogs`
8. `blog_tags`
9. `seo_pages`
10. `chat_leads`

## 10. Done Criteria for Initialization
1. Frontend runs with `npm run dev`.
2. Backend runs with `npm run dev`.
3. One API health endpoint works (`GET /api/health`).
4. Frontend can call backend base API.
5. Google login route initiates correctly.
6. Prisma migration for MySQL runs successfully.
7. Lint command runs successfully in both apps.
