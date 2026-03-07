# INIT.md - Project Initialization Guide

## 1. Prerequisites
- Node.js 20+
- npm 10+
- Git
- MongoDB (local or cloud)

## 2. Repository Setup
1. Clone repository:
   `git clone https://github.com/divya-projects-ai/veda-herbs.git`
2. Enter project folder:
   `cd veda-herbs`
3. Create branch for work:
   `git checkout -b feature/project-init`

## 3. Suggested Folder Structure
- `frontend/` -> React application
- `backend/` -> Node.js/Express API
- `docs/` -> project docs (optional expansion)

## 4. Frontend Initialization
1. Create React app (Vite recommended):
   `npm create vite@latest frontend -- --template react`
2. Install dependencies:
   `cd frontend && npm install`
3. Add router/state/UI libraries as needed.

## 5. Backend Initialization
1. Create backend directory and init npm:
   `mkdir backend && cd backend && npm init -y`
2. Install dependencies:
   `npm install express cors dotenv mongoose`
3. Install dev tools:
   `npm install -D nodemon`

## 6. Environment Files
- `backend/.env`
  - `PORT=5000`
  - `MONGO_URI=<your_mongo_uri>`
  - `JWT_SECRET=<your_secret>`
  - `PAYMENT_KEY=<provider_key>`
- `frontend/.env`
  - `VITE_API_URL=http://localhost:5000`

## 7. Git Workflow
- Use feature branches
- Open PRs to merge into `main`
- Write clear commit messages

## 8. Milestones
1. Base setup and routing
2. Product/category listing
3. Cart and checkout
4. Payment integration
5. Admin panel
6. Wishlist + sharing
7. Internationalization groundwork

## 9. Deployment Notes
- Frontend: Vercel/Netlify
- Backend: Render/Railway/AWS
- Database: MongoDB Atlas

## 10. Quality Basics
- Add linting and formatting
- Add basic tests for API and critical UI flows
- Add CI workflow on GitHub Actions
