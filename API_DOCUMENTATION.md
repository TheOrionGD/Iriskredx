# API Reference — Iriskredx

## 1. API Overview
- **Local Base URL:** `http://localhost:5000` (`backend/server.ts`)
- **Production Proxy:** `/api/(.*)` rewritten to `https://iriskredx-backend.onrender.com/api/$1` via `vercel.json`.
- **Content-Type:** `application/json`

## 2. Request Headers
| Header | Required | Purpose |
|---|---|---|
| `x-tenant-id` | Recommended | Scopes queries to the user's tenant (defaults to `'unassigned'`). |
| `x-user-role` | Recommended | Role identifier; `'super_admin'` bypasses tenant filtering. |
| `x-user-uid` | Optional | Firebase UID used to resolve `displayName` from `users` collection. |

## 3. Verified Endpoints

### `GET /`
Health check endpoint.
- **Response (`200 OK`):** `"Iriskredx Risk Engine API is running."`

### `GET /api/applications`
Returns all applications scoped by `getTenantQuery(req)`.
- **Response (`200 OK`):** `{ "success": true, "data": [ ... ] }`
- **Error (`500`):** `{ "success": false, "error": "..." }`

### `GET /api/applications/:id`
Returns a single application by `id` scoped by `getTenantQuery(req, { id })`.
- **Response (`200 OK`):** `{ "success": true, "data": { ... } }`
- **Not Found (`404`):** `{ "success": false, "error": "Application not found." }`

### `POST /api/applications`
Creates a new loan application in `draft` status.
- **Request Body:** `{ "companyName": string, "industry": string, "location": string, "amount": number }`
- **Validation (`400 Bad Request`):** Returns `{ "success": false, "error": "Missing required application fields." }` if any of the 4 fields are missing.

## 4. Related Documents
- [README.md](README.md) | [ARCHITECTURE.md](ARCHITECTURE.md) | [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)
