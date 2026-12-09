# Database Documentation — Iriskredx

## 1. Database Technology
- **Engine:** MongoDB (driver `mongodb ^7.5.0`)
- **Connection:** Configured via `MONGODB_URI` in `backend/database.ts` (`connectToDatabase()`, `getCollection(name)`).

## 2. Verified Collections

### `applications`
Stores corporate loan applications and their risk analysis state (created in `POST /api/applications` in `backend/server.ts`).

| Field | Type | Required | Description |
|---|---|---|---|
| `id` | `string` | Yes | Unique string identifier (`Date.now().toString()`) |
| `tenantId` | `string` | Yes | Tenant identifier (`x-tenant-id` or `'unassigned'`) |
| `companyName` | `string` | Yes | Borrower company name |
| `industry` | `string` | Yes | Borrower industry |
| `location` | `string` | Yes | Borrower location |
| `amount` | `number` | Yes | Requested loan amount |
| `status` | `string` | Yes | Application status (e.g., `'draft'`) |
| `riskScore` | `number` | Yes | Computed risk score (default `0`) |
| `lastUpdated` | `string` | Yes | Human-readable timestamp |
| `exposure` | `number` | Yes | Exposure amount |
| `defaultProbability` | `number` | Yes | Probability of default (default `0`) |
| `confidenceLevel` | `number` | Yes | Model confidence level (default `0`) |
| `aiRecommendationTitle` | `string` | Yes | AI recommendation summary |
| `aiRecommendationNotes` | `string` | Yes | AI recommendation details |
| `riskIndicators` | `array` | Yes | Array of risk indicator objects |
| `insights` | `array` | Yes | Array of AI/model insights |
| `comparisonData` | `array` | Yes | Peer/benchmark comparison data |
| `revenueData` | `array` | Yes | Historical/projected revenue series |
| `cashFlowData` | `array` | Yes | Cash flow series |

### `users`
Queried in `backend/server.ts` (`usersCol.findOne({ uid: userUid })`) and `backend/getUsers.ts`.

| Field | Type | Description |
|---|---|---|
| `uid` | `string` | Firebase user UID |
| `displayName` | `string` | User display name (fallback `'John Doe'`) |

## 3. Related Documents
- [README.md](README.md) | [ARCHITECTURE.md](ARCHITECTURE.md) | [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
