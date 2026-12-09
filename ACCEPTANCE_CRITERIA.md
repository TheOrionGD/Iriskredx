# Feature Acceptance Requirements — Iriskredx

## 1. Authentication & Role Routing
- **Precondition:** User is unauthenticated.
- **Expected Behaviour:** Accessing protected routes redirects to `/login`. Upon Firebase sign-in, `RoleDashboardRedirect` routes the user to their role-specific dashboard.
- **Verification Status:** Implemented in `src/App.tsx` and `src/components/dashboard/RoleRoute.tsx` (automated tests not yet configured).

## 2. Application Intake (`POST /api/applications`)
- **Positive Scenario:** Submitting `companyName`, `industry`, `location`, and `amount` creates a `draft` application with `riskScore: 0` and returns HTTP `200`.
- **Negative Scenario:** Omitting any required field returns HTTP `400` with `{ "success": false, "error": "Missing required application fields." }`.

## 3. Decision Workbench Role Restriction
- **Negative Scenario:** A user with `role === 'credit_officer'` navigating to `/decision-workbench/:id` sees `"Access Restrained"` and cannot save decisions.

## 4. Related Documents
- [README.md](README.md) | [PRD.md](PRD.md) | [USER_FLOW.md](USER_FLOW.md) | [TASK.md](TASK.md)
