# Development Task Tracking — Iriskredx

## 1. Completed Tasks
- **Multi-Tenant Infrastructure:** Implemented `TenantConsole.tsx`, `RoleRoute.tsx`, and backend `getTenantQuery()` scoping (`backend/server.ts`).
- **Core Pages & Components:** Implemented `LandingPage`, `Login`, role dashboards, `Portfolio`, `Intake`, `DataSources`, `RiskExplorer`, `DecisionWorkbench`, and `ModuleMonitor`.
- **Deployment Configuration:** Added `vercel.json` for SPA routing and `/api/*` proxy rewrites.
- **Repository Cleanup:** Removed legacy/unwanted root files and renamed `assests/` to `assets/`.

## 2. Pending Tasks & Technical Debt
| Task | Priority | Notes |
|---|---|---|
| Add automated test suite | High | No test runner (`vitest`, `jest`, `playwright`) is currently configured. |
| Server-side Firebase token verification | High | Backend currently trusts `x-tenant-id` and `x-user-role` headers. |
| Add CI/CD workflow | Medium | No `.github/workflows` configured for automated `tsc --noEmit` and `vite build`. |

## 3. Related Documents
- [README.md](README.md) | [PRD.md](PRD.md) | [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md)
