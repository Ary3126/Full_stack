# Week 5 Extra Task: MERN Capstone Verification & Deployment Checklist

Use this checklist to validate `pharmacy-app` end-to-end:

## 1. Environment & Database
- [ ] Copy `pharmacy-app/backend/.env.example` to `.env` and configure `MONGO_URI`, `JWT_SECRET`, and `PORT`.
- [ ] Run `node testConnection.js` inside `pharmacy-app/backend` to confirm MongoDB connectivity.
- [ ] Run `node seeder.js` to populate initial sample data if starting with an empty database.

## 2. Backend API Verification
- [ ] Start the backend server (`npm start` or `node server.js` in `pharmacy-app/backend`).
- [ ] Test key endpoints (GET products/medicines, POST order, Auth login/register) using Postman, Thunder Client, or `curl`.
- [ ] Verify proper HTTP status codes (`200`, `201`, `400`, `401`, `404`, `500`) and error responses.

## 3. Frontend & Integration
- [ ] Start the React frontend (`npm start` in `pharmacy-app/frontend`).
- [ ] Confirm CORS is configured properly and API calls succeed without console errors.
- [ ] Test responsive layout on desktop and mobile viewports.

## 4. Production Readiness
- [ ] Ensure `.env` and `node_modules/` are listed in `.gitignore`.
- [ ] Run `npm run build` in `pharmacy-app/frontend` to verify there are no build errors.
- [ ] Review `pharmacy-app/DEPLOYMENT_GUIDE.md` before deploying to Render, Railway, or Vercel.
