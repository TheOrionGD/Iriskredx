# Security Policy — Iriskredx

## 1. Security Architecture Overview
- **Authentication:** Client-side authentication via Firebase Authentication (`src/lib/firebase.ts`).
- **Authorization:** Route-level role guards in `src/App.tsx` (`ProtectedRoute`, `SuperAdminRoute`, `DecisionWorkbenchRoute`) and tenant-scoped MongoDB queries in `backend/server.ts` (`getTenantQuery()`).
- **Secret Management:** `.gitignore` excludes `.env` files; runtime secrets (`MONGODB_URI`, `GROQ_API_KEY`) are loaded via `dotenv`.

## 2. Known Security Limitations
- Backend tenant and role scoping currently relies on client-supplied HTTP headers (`x-tenant-id`, `x-user-role`). Server-side Firebase ID token verification is recommended before production deployment.

## 3. Reporting a Vulnerability
If you discover a security vulnerability, please report it privately to the repository maintainer via GitHub ([TheOrionGD](https://github.com/TheOrionGD)) rather than opening a public issue.
