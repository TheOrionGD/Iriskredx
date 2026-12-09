# Product Requirements Document (PRD) — Iriskredx

## 1. Product Overview and Vision
**Iriskredx** is a multi-tenant corporate credit risk intelligence and underwriting platform. It unifies loan application intake, data source ingestion, AI-assisted risk analysis, interactive risk exploration, and underwriting decision management into a single web application.

## 2. Problem Statement and Objectives
Corporate credit teams often rely on fragmented spreadsheets and disconnected tools for borrower intake, risk scoring, and decision memos. Iriskredx aims to:
1. Centralize corporate loan intake and portfolio tracking.
2. Enforce multi-tenant data isolation and role-based access control.
3. Provide explainable risk metrics, scenario simulation, and AI-assisted recommendations.
4. Standardize credit memo previews and decision workflows.

## 3. Target Users and Personas
| Persona | Role | Primary Goals |
|---|---|---|
| Super Administrator | `super_admin` | Manage tenants, monitor platform health, and oversee all portfolios. |
| Tenant Administrator | `tenant_admin` | Oversee organization-level portfolio, underwriters, and credit officers. |
| Underwriter | `underwriter` | Analyze borrower risk, run scenario simulations, and save credit decisions. |
| Credit Officer | `credit_officer` | Intake new loan applications and review risk data (read-only on decisions). |

## 4. Functional Requirements
- **FR-01 Authentication & RBAC:** Users authenticate via Firebase Auth (`src/lib/firebase.ts`) and are routed based on role (`src/components/dashboard/RoleRoute.tsx`).
- **FR-02 Application Intake:** Authorized users can submit new loan applications (`companyName`, `industry`, `location`, `amount`) via `src/pages/Intake.tsx` -> `POST /api/applications`.
- **FR-03 Risk Exploration:** Users can view risk scores, default probabilities, confidence meters, timelines, and run scenario simulations (`src/pages/RiskExplorer.tsx`).
- **FR-04 Decision Workbench:** Underwriters and admins can review AI recommendations, preview credit memos, and export reports (`src/pages/DecisionWorkbench.tsx`). `credit_officer` is restricted from saving decisions.
- **FR-05 Multi-Tenant Isolation:** Backend queries scope data by `tenantId` via `getTenantQuery()` in `backend/server.ts` (bypassed only for `super_admin`).

## 5. Non-Functional Requirements
- **Modularity:** Domain-grouped React components (`dashboard`, `decision`, `modules`, `portfolio`, `risk`, `shared`).
- **Responsiveness:** Tailwind CSS v4 responsive layouts (`p-6 md:p-12 max-w-7xl mx-auto`).
- **Deployment:** Frontend hosted on Vercel (`vercel.json`) with `/api/*` rewrites to the Express backend on Render.

## 6. Product Scope & Implementation Status
- **Implemented:** Frontend SPA routes and UI components, Firebase Auth integration, Express REST API, MongoDB connection, Groq/GenAI analysis integration.
- **Partially Implemented:** Automated testing (no test runner configured) and `.env.example` documentation.
- **Planned / Out of Scope:** Live credit bureau/banking core integrations, server-side Firebase ID token verification, CI/CD pipelines.

## 7. Related Documents
- [README.md](README.md) | [ARCHITECTURE.md](ARCHITECTURE.md) | [USER_FLOW.md](USER_FLOW.md) | [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md)
