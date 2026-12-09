# System Architecture — Iriskredx

## 1. Architecture Overview
Iriskredx follows a decoupled client-server architecture:
- **Frontend:** React 19 SPA bundled with Vite (`src/`), using Firebase Authentication for identity and React Router v7 for role-based navigation.
- **Backend:** Express 4 REST API (`backend/server.ts`) connected to MongoDB (`backend/database.ts`) and LLM analysis (`backend/groq.ts`).

## 2. System Diagram

```mermaid
flowchart TD
    User["User Browser"] --> Vite["React 19 SPA (Vercel / Vite :3000)"]
    Vite -->|"Auth"| Firebase["Firebase Authentication"]
    Vite -->|"/api/* + x-tenant-id, x-user-role, x-user-uid"| Express["Express 4 API (Render / :5000)"]
    Express -->|"getTenantQuery()"| Mongo["MongoDB (applications, users)"]
    Express -->|"generateAnalysisReport()"| Groq["Groq / GenAI"]
```

## 3. Module Responsibilities
| Module | Location | Responsibility |
|---|---|---|
| Routing & Guards | `src/App.tsx`, `src/components/dashboard/RoleRoute.tsx` | Role-based access (`ProtectedRoute`, `SuperAdminRoute`, `DecisionWorkbenchRoute`) |
| Auth Context | `src/contexts/AuthContext.tsx` | Firebase auth state and user profile management |
| Risk & Decision UI | `src/components/risk/`, `src/components/decision/` | Risk charts, scenario simulation, credit memo preview |
| API Server | `backend/server.ts` | REST endpoints, CORS, request logging, tenant query scoping |
| Database Layer | `backend/database.ts` | MongoDB connection (`MONGODB_URI`) and `getCollection()` |
| AI Analysis | `backend/groq.ts` | `generateAnalysisReport()` using `GROQ_API_KEY` and `GROQ_MODEL` |

## 4. Known Architectural Limitations
- Tenant and role scoping on the backend relies on client-supplied HTTP headers (`x-tenant-id`, `x-user-role`) rather than server-verified Firebase ID tokens.

## 5. Related Documents
- [README.md](README.md) | [TECH_STACK.md](TECH_STACK.md) | [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) | [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
