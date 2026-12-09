<table align="center" width="100%">
  <tr>
    <td align="center" style="border: 2px solid #C9A227; padding: 28px; background-color: #414A4C;">
      <h1 align="center"><strong>Iriskredx</strong></h1>
      <p align="center">
        <em>Multi-tenant AI-powered corporate credit risk intelligence, underwriting, and portfolio analytics platform</em>
      </p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/logo.png" alt="Iriskredx — Project Logo" width="180" />
</p>

<p align="center">
  [![License](https://img.shields.io/badge/License-MIT-C9A227?style=flat-square)](LICENSE)
  [![Status](https://img.shields.io/badge/Status-Active%20Development-C0C0C0?style=flat-square)]()
  [![Technology](https://img.shields.io/badge/Built%20With-React%2019%20%2B%20Express%20%2B%20MongoDB-D4AF77?style=flat-square)]()
</p>

<p align="center">
  <strong>End-to-end credit risk assessment, AI-assisted underwriting, multi-tenant role governance, and portfolio monitoring.</strong>
</p>

---

## 1. Project Title and Tagline

### Iriskredx

Iriskredx is a full-stack, multi-tenant corporate credit risk and underwriting web application. It provides financial institutions, credit officers, underwriters, and platform administrators with a unified workspace to intake loan applications, ingest financial and external data sources, run AI-assisted risk analysis, explore risk indicators, simulate scenarios, and record underwriting decisions with auditability.

**Tagline:** Intelligent multi-tenant credit risk analysis and underwriting workbench.

| Project information | Details |
|---|---|
| Project name | Iriskredx |
| Project category | Full-Stack Web Application (FinTech / Credit Risk Platform) |
| Primary domain | Corporate Credit Underwriting & Portfolio Risk Analytics |
| Development status | Active Development |
| Primary language | TypeScript |
| Main framework | React 19 (Vite) + Express 4 (Node.js) |
| Repository | [https://github.com/TheOrionGD/Iriskredx](https://github.com/TheOrionGD/Iriskredx) |
| License | MIT License |

### Project identity

Iriskredx combines a React 19 + Tailwind CSS v4 frontend with an Express + MongoDB backend and Firebase Authentication. Unlike generic dashboards, it is structured around a multi-tenant, role-based underwriting workflow (`super_admin`, `tenant_admin`, `underwriter`, `credit_officer`) where tenant isolation is enforced via request headers (`x-tenant-id`, `x-user-role`, `x-user-uid`) and route-level guards.

The application is designed for credit risk teams evaluating corporate borrowers, offering interactive risk exploration, scenario simulation, credit memo previews, and AI-generated risk recommendations.

### Project objectives

1. Centralize corporate loan intake, data source ingestion, and credit risk scoring in a single web workspace.
2. Enforce multi-tenant data isolation and role-based access control across platform, tenant, and underwriting views.
3. Provide explainable risk insights, confidence meters, timeline tracking, and what-if scenario simulation for underwriters.
4. Support AI-assisted risk analysis and credit memo generation through backend LLM integration.

---

## 2. Visual Showcase

### Primary application preview

![Primary application preview](public/logo.png)

*Figure 1: Iriskredx brand mark (`public/logo.png`).*

### Additional visual references

| Preview | Description |
|---|---|
| `public/demo-video.mp4` | Application demonstration video bundled in `public/`. |
| `public/favicon.svg` | Vector favicon used in `index.html`. |
| `assets/logo.png` | Alternate project logo stored in `assets/`. |

### Architecture preview

```mermaid
flowchart LR
    Client["React 19 + Vite Frontend"] -->|"/api/* (REST + Tenant Headers)"| API["Express 4 Risk Engine API"]
    Client -->|"Auth (Email/Password)"| Firebase["Firebase Authentication"]
    API -->|"CRUD & Queries"| MongoDB["MongoDB"]
    API -->|"AI Analysis"| LLM["Google GenAI / Groq"]
```

*Figure 2: High-level system architecture connecting the React frontend, Firebase Auth, Express API, MongoDB, and AI services.*

### Visual asset information

- Main interface: Multi-page SPA with a landing page, role-specific dashboards, portfolio view, risk explorer, data sources, module monitor, and decision workbench.
- Navigation: Spotlight-style navigation bar (`SpotlightNavbar.tsx`) and command palette (`CommandPalette.tsx`) for quick route switching.
- Primary workflow: Intake -> Data Sources -> Risk Explorer -> Decision Workbench -> Portfolio Monitoring.
- Responsive behavior: Built with Tailwind CSS v4 responsive grid and utility classes (`p-6 md:p-12 max-w-7xl mx-auto`).
- Design characteristics: Custom sage/forest/olive/moss color palette with Three.js 3D visual elements (`@react-three/fiber`, `@react-three/drei`) and Motion animations.

---

## 3. About the Project

### Project overview

Iriskredx addresses the fragmented workflow of corporate credit underwriting. Credit teams typically juggle spreadsheets, disparate data sources, manual risk scoring, and disconnected approval documents. Iriskredx consolidates these steps into a structured pipeline backed by MongoDB and an Express API.

### Problem statement

Corporate credit evaluation requires synthesizing financial statements, industry benchmarks, exposure metrics, and qualitative risk indicators. Manual processes introduce delays, inconsistent scoring, lack of audit trails, and weak tenant/role separation when multiple institutions or teams share a platform.

### Proposed solution

Iriskredx provides:
- **Structured Application Intake (`Intake.tsx`):** Captures borrower company name, industry, location, and requested loan amount.
- **Risk Explorer (`RiskExplorer.tsx`):** Visualizes risk scores, default probability, confidence levels, risk timelines, and scenario simulations.
- **Decision Workbench (`DecisionWorkbench.tsx`):** Allows authorized underwriters and admins to review AI recommendations, preview credit memos, and export reports.
- **Multi-Tenant Governance (`TenantConsole.tsx`, `RoleRoute.tsx`):** Separates data by `tenantId` and restricts sensitive actions (such as saving decisions) by user role.

### Target audience

| Audience | Requirement | Relevant functionality |
|---|---|---|
| Super Administrator | Platform-wide tenant management and oversight | `SuperAdminDashboard.tsx`, `TenantConsole.tsx`, `PlatformOverview.tsx` |
| Tenant Administrator | Organization-level portfolio and team oversight | `TenantAdminDashboard.tsx`, `Portfolio.tsx` |
| Underwriter | Deep risk analysis, scenario simulation, and final credit decisions | `UnderwriterDashboard.tsx`, `RiskExplorer.tsx`, `DecisionWorkbench.tsx` |
| Credit Officer | Application intake and read-only risk review | `Intake.tsx`, `DataSources.tsx` (restricted from saving decisions) |

### Project scope

**Included in the current implementation**

- React 19 SPA with React Router v7 and role-based route protection.
- Firebase Authentication integration (`src/lib/firebase.ts`, `src/contexts/AuthContext.tsx`).
- Express 4 REST API (`backend/server.ts`) with MongoDB persistence (`backend/database.ts`).
- AI analysis integration (`backend/groq.ts` / `@google/genai`).
- Portfolio analytics, risk comparison, scenario simulator, credit memo preview, and audit log timeline components.

**Partially implemented**

- Environment configuration (`.env.example` currently contains minimal placeholder comments; backend expects `PORT`, MongoDB URI, and AI API keys via `.env`).
- Automated test suite (no unit/integration test runner is configured in `package.json`).

**Outside the current implementation**

- Production banking core integrations and live credit bureau feeds.
- Automated CI/CD pipelines (no `.github/workflows` present).

### Current implementation status

The core frontend pages, component library, Express API endpoints, and MongoDB connection layer are implemented. The frontend is configured for Vercel deployment (`vercel.json`) proxying `/api/*` to a Render backend (`https://iriskredx-backend.onrender.com/api/$1`).

---

## 4. Why This Project Matters

### Practical problem

Evaluating corporate creditworthiness requires balancing quantitative exposure metrics with qualitative risk signals. Without a unified system, underwriters spend excessive time gathering data rather than analyzing risk.

### Existing challenges

1. **Fragmented Underwriting Tools:** Borrower intake, financial charts, and decision memos often live in separate tools.
2. **Lack of Role & Tenant Isolation:** Multi-institution platforms require strict boundaries between tenants and between credit officers and final decision-makers.
3. **Opaque Risk Scoring:** Teams need explainable evidence, confidence indicators, and what-if scenario testing rather than black-box numbers.

### Project approach

Iriskredx separates concerns into a modular React frontend (`src/pages`, `src/components/risk`, `src/components/decision`, `src/components/portfolio`) and a lightweight TypeScript Express backend (`backend/server.ts`). Tenant context is passed consistently via HTTP headers and validated on API queries.

### Expected benefits

| Area | Expected benefit | Implementation evidence |
|---|---|---|
| Underwriting Speed | Centralized intake, risk charts, and credit memo preview | `Intake.tsx`, `RiskExplorer.tsx`, `CreditMemoPreview.tsx` |
| Governance | Role-based route guards and tenant-scoped database queries | `RoleRoute.tsx`, `getTenantQuery()` in `backend/server.ts` |
| Explainability | Confidence meters, evidence panels, and scenario simulators | `ConfidenceMeter.tsx`, `InsightEvidencePanel.tsx`, `ScenarioSimulator.tsx` |

### Limitations and practical considerations

- `npx tsc --noEmit` and `vite build` require installing dependencies in both root and `backend/` first.
- External AI analysis and MongoDB persistence require valid runtime environment variables not committed to the repository.

---

## 5. Key Features

### Feature 01 — Multi-Tenant Role-Based Access Control

**Purpose:** Enforce strict data isolation between organizations and restrict sensitive underwriting actions by role.

**Description:** Users authenticate via Firebase and are mapped to roles (`super_admin`, `tenant_admin`, `underwriter`, `credit_officer`). Routes and API queries filter data by `tenantId` unless the user is a `super_admin`.

**How it works:**
1. User signs in via `Login.tsx` using Firebase Authentication.
2. `AuthContext.tsx` loads the user profile and role.
3. `ProtectedRoute`, `SuperAdminRoute`, and `DecisionWorkbenchRoute` in `src/App.tsx` gate access to views.
4. Backend `getTenantQuery()` in `backend/server.ts` scopes MongoDB queries using `x-tenant-id` and `x-user-role`.

**Technical implementation:** `src/contexts/AuthContext.tsx`, `src/components/dashboard/RoleRoute.tsx`, `backend/server.ts`.

**Implementation status:** IMPLEMENTED_AND_VERIFIED (code-level).

### Feature 02 — Risk Explorer & Scenario Simulator

**Purpose:** Provide interactive visualization of borrower risk, exposure, default probability, and what-if stress testing.

**Description:** Underwriters can inspect risk timelines, compare risk indicators, filter insights, and adjust parameters in a scenario simulator.

**How it works:**
1. Application data is fetched from `/api/applications/:id`.
2. `RiskExplorer.tsx` renders `ConfidenceMeter`, `InsightEvidencePanel`, `InsightPriorityPanel`, `ModelInsightPanel`, `RiskComparisonPanel`, `RiskFilters`, `RiskTimeline`, and `ScenarioSimulator`.

**Technical implementation:** `src/pages/RiskExplorer.tsx`, `src/components/risk/*`, `recharts`.

**Implementation status:** IMPLEMENTED_AND_VERIFIED (code-level).

### Feature 03 — Decision Workbench & Credit Memo Export

**Purpose:** Enable underwriters and admins to review AI recommendations, generate credit memos, and record final decisions.

**Description:** Displays AI-generated recommendation titles/notes, allows memo previewing, and provides report export controls. Credit officers are explicitly blocked from saving decisions.

**How it works:**
1. Authorized user opens `/decision-workbench/:id`.
2. `DecisionWorkbenchRoute` verifies the user is not a `credit_officer`.
3. `CreditMemoPreview.tsx` and `ReportExportPanel.tsx` render the decision summary and export options.

**Technical implementation:** `src/pages/DecisionWorkbench.tsx`, `src/components/decision/*`.

**Implementation status:** IMPLEMENTED_AND_VERIFIED (code-level).

### Feature inventory

| Feature | Module | Status | Verification evidence |
|---|---|---|---|
| Application Intake | `src/pages/Intake.tsx` | Implemented | `POST /api/applications` in `backend/server.ts` |
| Portfolio Analytics | `src/pages/Portfolio.tsx` | Implemented | `src/components/portfolio/PortfolioAnalytics.tsx` |
| Data Sources | `src/pages/DataSources.tsx` | Implemented | Frontend page & routing in `src/App.tsx` |
| Module & System Health | `src/pages/ModuleMonitor.tsx` | Implemented | `src/components/modules/SystemHealthPanel.tsx` |
| Tenant Console | `src/pages/TenantConsole.tsx` | Implemented | `SuperAdminRoute` in `src/App.tsx` |
| Command Palette & Guided Tour | `src/components/shared/` | Implemented | `CommandPalette.tsx`, `GuidedTour.tsx` |

### Supporting capabilities

- Notification system (`src/components/shared/NotificationSystem.tsx`)
- Audit log timeline (`src/components/shared/AuditLogTimeline.tsx`)
- Data freshness indicator (`src/components/shared/DataFreshnessIndicator.tsx`)
- System loader (`src/components/SystemLoader.tsx`)

---

## 6. How It Works

### System execution overview

When started via `npm run dev`, the root `package.json` spawns both the Express backend (`npm run dev --prefix backend`) and the Vite frontend dev server (`npx vite --port=3000 --host=0.0.0.0`).

### Primary execution lifecycle

```mermaid
flowchart TD
    A["User Opens App (Vite :3000)"] --> B["Firebase Auth Check (AuthContext)"]
    B -->|"Unauthenticated"| C["LandingPage / Login"]
    B -->|"Authenticated"| D["RoleDashboardRedirect / ProtectedRoute"]
    D --> E["API Request (/api/applications)"]
    E --> F["Express Server (:5000) + getTenantQuery()"]
    F --> G["MongoDB Collection Query"]
    F --> H["AI Analysis (groq.ts / @google/genai)"]
    G --> I["JSON Response to React UI"]
    H --> I
```

### Request processing

1. **Input:** User submits forms or navigates routes in the React SPA.
2. **Validation:** Required fields (e.g., `companyName`, `industry`, `location`, `amount` in `POST /api/applications`) are validated on the Express server.
3. **Processing:** `backend/server.ts` applies tenant scoping via `getTenantQuery()` and invokes AI analysis helpers when requested.
4. **Persistence:** Data is stored and queried in MongoDB (`backend/database.ts`).
5. **Response:** Express returns `{ success: true, data: ... }` JSON payloads.
6. **Error handling:** Express catches errors and returns HTTP `400`/`404`/`500` with `{ success: false, error: ... }`.

---

## 7. Technology Stack

### Technology overview

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Language | TypeScript | ~5.8.2 | Type-safe frontend and backend development |
| Frontend | React | ^19.0.0 | Component-based UI |
| Build Tool | Vite | ^6.2.0 | Fast dev server and production bundling |
| Styling | Tailwind CSS | ^4.1.14 | Utility-first styling (`@tailwindcss/vite`) |
| Routing | React Router DOM | ^7.18.1 | Client-side SPA routing |
| Charts & 3D | Recharts / Three.js | ^3.8.0 / ^0.183.2 | Data visualization and 3D graphics |
| Backend | Express | ^4.21.2 | REST API server |
| Database | MongoDB | ^7.5.0 | Document database persistence |
| Authentication | Firebase | ^12.16.0 | User authentication |
| AI Integration | `@google/genai` | ^1.29.0 | AI-assisted risk analysis |
| Deployment | Vercel | — | Frontend hosting & `/api/*` rewrite |

### Development and build tools

- `tsx` (`^4.21.0`) for running TypeScript backend scripts directly.
- `tsc --noEmit` (`npm run lint`) for static type checking.
- `autoprefixer` (`^10.4.21`) for CSS vendor prefixing.

---

## 8. Application Preview

### Interface overview

The application provides dedicated views for:
- **Landing & Login:** `LandingPage.tsx`, `Login.tsx`
- **Role Dashboards:** `SuperAdminDashboard.tsx`, `TenantAdminDashboard.tsx`, `UnderwriterDashboard.tsx`
- **Core Workflows:** `Dashboard.tsx`, `Portfolio.tsx`, `Intake.tsx`, `DataSources.tsx`, `RiskExplorer.tsx`, `DecisionWorkbench.tsx`, `ModuleMonitor.tsx`, `TenantConsole.tsx`, `PlatformOverview.tsx`

---

## 9. Getting Started

### Prerequisites

| Requirement | Minimum version | Purpose |
|---|---|---|
| Node.js | 18+ (recommended) | JavaScript/TypeScript runtime |
| npm | 9+ | Package management |
| MongoDB | — | Database (local or Atlas) |

### Clone the repository

```bash
git clone https://github.com/TheOrionGD/Iriskredx.git
cd Iriskredx
```

### Install dependencies

Install both frontend (root) and backend dependencies:

```bash
npm install
npm install --prefix backend
```

### Environment configuration

Create a `.env` file in the project root (or configure environment variables for the backend):

```bash
cp .env.example .env
```

Configure the backend variables as needed by `backend/server.ts`, `backend/database.ts`, and `backend/groq.ts` (such as `PORT`, MongoDB connection string, and AI API keys). Never commit real credentials or secrets.

### Start the development environment

```bash
npm run dev
```

This starts the backend server (default port `5000`) and the Vite frontend dev server on port `3000`. Alternatively, on Windows PowerShell, you can use `run.ps1`.

### Build the application

```bash
npm run build
```

### Run type checks

```bash
npm run lint
```

---

## 10. How to Use

### Initial access

1. Open `http://localhost:3000` in your browser.
2. Navigate to `/login` to sign in with Firebase Authentication.
3. Upon login, `RoleDashboardRedirect` routes you to your role-appropriate dashboard.

### Main application workflow

1. **Intake:** Submit a new corporate loan application in `/intake`.
2. **Data Sources:** Review or attach supporting financial/external data in `/data-sources`.
3. **Risk Explorer:** Inspect risk indicators, confidence meters, and run scenario simulations in `/risk-explorer/:id`.
4. **Decision Workbench:** Review AI recommendations and export credit memos in `/decision-workbench/:id` (Underwriter / Admin roles).

### Role-based operations

| Role | Available actions | Restrictions |
|---|---|---|
| `super_admin` | Full platform access, `TenantConsole`, cross-tenant queries | None |
| `tenant_admin` | Tenant portfolio, underwriting, and team views | Scoped to own `tenantId` |
| `underwriter` | Risk exploration, scenario simulation, saving decisions | Scoped to own `tenantId` |
| `credit_officer` | Application intake and risk viewing | Blocked from saving decisions in `DecisionWorkbench` |

---

## 11. Project Highlights

### Engineering highlights

- **Concurrent Dev Script:** Root `package.json` launches both the Express backend and Vite frontend from a single `npm run dev` command.
- **Tenant-Scoped Query Helper:** `getTenantQuery()` in `backend/server.ts` centralizes multi-tenant filtering.
- **Modular Component Architecture:** UI components are cleanly grouped by domain (`dashboard`, `decision`, `modules`, `portfolio`, `risk`, `shared`).

---

## 12. Technical Overview

### Project structure

```text
Iriskredx/
├── assets/
│   └── logo.png
├── backend/
│   ├── database.ts
│   ├── getUsers.ts
│   ├── groq.ts
│   ├── package.json
│   ├── server.ts
│   └── tsconfig.json
├── public/
│   ├── demo-video.mp4
│   ├── favicon.svg
│   └── logo.png
├── src/
│   ├── components/
│   │   ├── dashboard/
│   │   ├── decision/
│   │   ├── modules/
│   │   ├── portfolio/
│   │   ├── risk/
│   │   ├── shared/
│   │   └── SystemLoader.tsx
│   ├── contexts/
│   ├── lib/
│   ├── pages/
│   │   └── dashboards/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── .env.example
├── .gitignore
├── index.html
├── LICENSE
├── metadata.json
├── package.json
├── README.md
├── run.ps1
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

### Module responsibilities

| Module | Responsibility | Main implementation |
|---|---|---|
| Frontend App & Routing | SPA routing, role guards, layout | `src/App.tsx` |
| Auth & Contexts | Firebase auth state, alerts, feature flags | `src/contexts/*` |
| Risk & Decision UI | Risk charts, simulators, memo previews | `src/components/risk/*`, `src/components/decision/*` |
| Backend API | REST endpoints, tenant scoping, request logging | `backend/server.ts` |
| Database Layer | MongoDB connection and collection access | `backend/database.ts` |
| AI Analysis | LLM-powered risk report generation | `backend/groq.ts` |

---

## 13. Security and Reliability

- **Authentication:** Handled client-side via Firebase Authentication (`src/lib/firebase.ts`).
- **Authorization:** Enforced in React routes (`ProtectedRoute`, `SuperAdminRoute`, `DecisionWorkbenchRoute`) and scoped in backend MongoDB queries via `x-tenant-id` and `x-user-role` headers.
- **Secret Management:** `.gitignore` excludes `.env` files; `dotenv` loads environment variables at runtime.
- **Known Limitations:** Header-based tenant/role passing (`x-tenant-id`, `x-user-role`) relies on client-supplied headers and should be paired with server-side Firebase ID token verification for production hardening.

---

## 14. Testing and Deployment

### Build & type-check verification

```bash
npm run lint
npm run build
```

### Deployment architecture

- **Frontend:** Configured for Vercel (`vercel.json`), which rewrites `/api/(.*)` to `https://iriskredx-backend.onrender.com/api/$1` and falls back to `/index.html` for SPA routing.
- **Backend:** Node.js Express server (`npm start --prefix backend`) designed for hosting on Render or similar Node.js platforms.

---

## 15. Future Improvements

1. **Automated Testing:** Add unit and integration tests (e.g., Vitest / Playwright) for risk calculations, role guards, and API endpoints.
2. **Server-Side Token Verification:** Verify Firebase ID tokens in Express middleware rather than trusting client-sent role/tenant headers.
3. **CI/CD Pipeline:** Add GitHub Actions for automated `tsc --noEmit` and `vite build` checks on pull requests.

---

## 16. Skills Demonstrated

| Skill | Application in this project | Evidence |
|---|---|---|
| Full-Stack TypeScript | Shared types and end-to-end TS across React and Express | `src/types.ts`, `backend/server.ts` |
| Multi-Tenant Architecture | Tenant-scoped queries and role-based route guards | `getTenantQuery()`, `RoleRoute.tsx` |
| Data Visualization | Interactive risk charts, timelines, and 3D elements | `recharts`, `three`, `@react-three/fiber` |
| AI Integration | Automated risk analysis and recommendation generation | `backend/groq.ts`, `@google/genai` |

---

## 17. Author Profile

### Project author

**Godfrey T R (TheOrionGD)**

### Profiles

- GitHub: [https://github.com/TheOrionGD](https://github.com/TheOrionGD)
- LinkedIn: [https://www.linkedin.com/in/theoriongd/](https://www.linkedin.com/in/theoriongd/)

### Repository contributors

- TheOrionGD (Admin, Accepted): [https://github.com/TheOrionGD](https://github.com/TheOrionGD)
- GRISH-SWIZZ (Write, Accepted): [https://github.com/GRISH-SWIZZ](https://github.com/GRISH-SWIZZ)
- Girijesh26 (Write, Accepted): [https://github.com/Girijesh26](https://github.com/Girijesh26)

---

## 18. License and Acknowledgements

### License

This project is distributed under the **MIT License**.

See the [LICENSE](LICENSE) file for complete licensing terms.

### Third-party acknowledgements

| Resource | Purpose | Attribution or license |
|---|---|---|
| React & Vite | Frontend UI and build tooling | MIT License |
| Express & MongoDB | Backend REST API and database | MIT / Apache-2.0 |
| Firebase | Authentication | Google Firebase Terms |
| Recharts & Three.js | Data visualization and 3D rendering | MIT License |

### Final note

Iriskredx is an active full-stack credit risk and underwriting platform combining React 19, Express, MongoDB, Firebase Auth, and AI-assisted risk analysis.

---

<p align="center">
  <sub>Powered by React 19, TypeScript, Express, MongoDB &amp; Vite · Developed and maintained by <a href="https://github.com/TheOrionGD">TheOrionGD</a></sub>
</p>

<p align="center">
  <sub>Part of TheOrionGD Product Line · Iriskredx</sub>
</p>
