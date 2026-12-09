# User Journey Documentation — Iriskredx

## 1. User Roles and Permissions
| Role | Access Scope |
|---|---|
| `super_admin` | Full platform access, `TenantConsole`, cross-tenant data |
| `tenant_admin` | Tenant portfolio, underwriting, and decision workbench |
| `underwriter` | Risk explorer, scenario simulator, and decision workbench |
| `credit_officer` | Application intake and risk viewing (blocked from saving decisions) |

## 2. Main Navigation & Underwriting Flow

```mermaid
flowchart TD
    A["LandingPage (/)"] --> B["Login (/login)"]
    B -->|"Firebase Auth"| C["RoleDashboardRedirect"]
    C --> D["Portfolio / Role Dashboard"]
    D --> E["Intake (/intake)"]
    E --> F["Data Sources (/data-sources)"]
    F --> G["Risk Explorer (/risk-explorer/:id)"]
    G --> H["Decision Workbench (/decision-workbench/:id)"]
    H -->|"credit_officer"| I["Access Restrained"]
    H -->|"underwriter / admin"| J["Save Decision & Export Memo"]
```

## 3. Related Documents
- [README.md](README.md) | [PRD.md](PRD.md) | [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md)
