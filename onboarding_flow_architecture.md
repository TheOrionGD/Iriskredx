# Tenant & User Onboarding Flow Architecture

This document describes the step-by-step architectural workflow for onboarding new tenants and users within the **IntelliCredit Risk Engine** developed by **Swiztek**. 

Specifically, it details the two-stage onboarding synchronization sequence:
1. **Firebase Account Creation** (generating the primary authentication node).
2. **Database Profile Binding** (syncing the Firebase UID with the MongoDB `users` collection to store custom application metadata, tenant mapping, and role permissions).

---

## 1. Architectural Overview

To guarantee security, structural isolation, and clean authentication boundaries, we decouple credentials from profile data:

* **Firebase Auth** acts as the secure identity provider (retains email, phone, credentials, and password hash).
* **MongoDB** acts as the authorization engine (maps user UIDs to roles like `underwriter`, links them to specific tenants like `tenant-ssr-industries`, and tracks profile metadata).

```
 ┌───────────────────────────┐         ┌───────────────────────────┐
 │  Firebase Auth Provider   │         │    MongoDB Data Store     │
 ├───────────────────────────┤         ├───────────────────────────┤
 │ - Email/Password Record   │  Sync   │ - Tenant Mapping ID       │
 │ - Auth Provider Token     ├────────►│ - Custom RBAC Role        │
 │ - Cryptographic UID       │  (UID)  │ - Display Name Profile    │
 └───────────────────────────┘         └───────────────────────────┘
```

---

## 2. Step-by-Step Onboarding Sequence

Below is the execution pathway for onboarding a user, representing both **Manual / Self-Service Console Setup** and **Programmatic API Seeding**.

```
[ User Register Form / Seeder ]
               │
               ▼
┌──────────────────────────────┐
│  1. Create Firebase Account  │ ──► REST / Client SDK: signUp
└──────────────┬───────────────┘
               │
               ├─► Success: Returns cryptographic Firebase UID (e.g., 'iYgZyrRl...')
               ▼
┌──────────────────────────────┐
│   2. Sign UID with MongoDB   │ ──► POST: /api/users/sync
└──────────────┬───────────────┘
               │
               ├─► Inserts user profile matching UID to Tenant (tenant-ssr-industries)
               ▼
      [ Active User Session ]
```

### Walkthrough of Stages:

### Stage A: Firebase Identity Creation
1. The client or administrative seeding tool submits the candidate credentials (`email`, `password`) to Firebase.
2. Firebase registers the user, generates a unique, cryptographically signed user ID (`uid`), and returns it to the client.

### Stage B: MongoDB Profile Synchronization
1. The client gathers the Firebase `uid` and marries it with system-level properties:
   * `tenantId` (e.g., `tenant-ssr-industries`)
   * `role` (e.g., `tenant_admin` | `underwriter` | `credit_officer`)
   * `displayName` (e.g., `Godfrey`)
2. A POST dispatch is sent to the backend endpoint `/api/users/sync` (defined in [server.ts](file:///o:/PROJECTS/IntelliCredit-RiskEngine/server.ts#L346-L397)).
3. The Express backend updates/inserts the profile record in the MongoDB `users` collection, storing the Firebase `uid` as the primary lookup reference.

---

## 3. Implementation Details

### A. Programmatic REST Seeding Endpoint
For automated setups (like the client onboarding script), we hit the Firebase Identity Toolkit REST APIs. This bypasses the need for thick browser SDK wrappers during CLI administration.

**Request Structure (Firebase Sign-Up API):**
```http
POST https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=VITE_FIREBASE_API_KEY
Content-Type: application/json

{
  "email": "manager@ssrindustries.com",
  "password": "SSRAdminPass2026",
  "returnSecureToken": true
}
```

**Response Format:**
```json
{
  "localId": "iYgZyrRlkMRDhY2c0jiOXQIvAgE3",
  "email": "manager@ssrindustries.com",
  "idToken": "eyJhbGciOi...",
  "refreshToken": "AMf-vJy...",
  "expiresIn": "3600"
}
```

### B. MongoDB Profile Binding
Once the UID (`localId`) is retrieved, the sync engine binds it directly with tenant records in MongoDB:

```typescript
const dbUser = {
  uid: "iYgZyrRlkMRDhY2c0jiOXQIvAgE3",
  email: "manager@ssrindustries.com",
  displayName: "Godfrey",
  role: "tenant_admin",
  tenantId: "tenant-ssr-industries",
  createdAt: new Date("2026-07-12T00:00:00Z"),
  lastLogin: new Date().toISOString()
};

// Bind record in MongoDB
await usersCollection.updateOne(
  { email: dbUser.email },
  { $set: dbUser },
  { upsert: true }
);
```

---

## 4. Verification and Security Enforcement

When the onboarded user logs in:
1. They authenticate with Firebase and get a Session Token.
2. The client intercepts subsequent API calls, injecting security headers in [AuthContext.tsx](file:///o:/PROJECTS/IntelliCredit-RiskEngine/src/contexts/AuthContext.tsx#L30-L52):
   * `x-tenant-id`: `tenant-ssr-industries`
   * `x-user-role`: `tenant_admin`
   * `x-user-uid`: `iYgZyrRlkMRDhY2c0jiOXQIvAgE3`
3. The Express middleware decorates the database queries, guaranteeing database query containment:
   ```typescript
   function getTenantQuery(req: any, baseQuery: any = {}) {
     const tenantId = req.headers['x-tenant-id'];
     const userRole = req.headers['x-user-role'];
     
     if (userRole === 'super_admin') return baseQuery;
     return { ...baseQuery, tenantId: tenantId };
   }
   ```

---

## Related Specifications & Files
* [tenants_setup_spec.md](file:///o:/PROJECTS/IntelliCredit-RiskEngine/tenants_setup_spec.md) - The target identities list and role configuration settings.
* [auth_integration_architecture.md](file:///o:/PROJECTS/IntelliCredit-RiskEngine/auth_integration_architecture.md) - Architectural explanation of user session and sign-in verification.
* [ssr_industries_sample.csv](file:///o:/PROJECTS/IntelliCredit-RiskEngine/ssr_industries_sample.csv) - Seeded testing risk dataset containing 200 rows and 200 columns for system verification.
