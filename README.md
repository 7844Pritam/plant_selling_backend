# Plant Backend (ESM) - Full Project

This repository is a full production-like Node.js backend scaffold using ESM imports and modern JS. It includes:
- JWT authentication (student, admin, superadmin)
- Categories & subcategories
- Products
- Orders with tracking & status updates
- Admin routes for user management
- Validation, rate limiting, helmet, basic logging
- Seeder to create sample users and data

## Quick start
1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install deps: `npm install`
3. Seed sample data: `npm run seed`
4. Start server: `npm run dev` (development) or `npm start` (production)

## Notes
- Use Node >=18 for best compatibility with ESM.
- Enhance with S3 image uploads, Redis caching, CI/CD, and tests for production use.
# plant_selling_backend
