# IntelliCredit Risk Engine — Tenant & User Provisioning Specification

This document details the configuration specification for establishing the multi-tenant architecture on **IntelliCredit Risk Engine** developed by team **Swiztek**. 

It outlines the predefined identities, user accounts, database schemas, and Firebase configurations required to model the system provider context (**Swiztek**) and the client tenant context (**SSR Industries**).

---

## 1. Architectural Entities

### A. The System Provider: Swiztek
* **Context:** Overall product developer, vendor, and platform administrator.
* **Database Tenant ID:** `tenant-swiztek` (Reserved for platform orchestration)
* **Predefined Roles:** `super_admin`

### B. The Client Tenant: SSR Industries
* **Context:** The financial institution requesting credit intelligence services for their commercial lending operations.
* **Database Tenant ID:** `tenant-ssr-industries`
* **Predefined Roles:** `tenant_admin`, `underwriter`, `credit_officer`

---

## 2. User Roles & Capabilities

| System Role | Scope | Home Dashboard | Operations |
|---|---|---|---|
| `super_admin` | Platform-wide | `/dashboard/super-admin` | Provision new client bank partitions, manage fleet state, monitor global SLA metrics. |
| `tenant_admin` | Single Tenant (`tenant-ssr-industries`) | `/dashboard/tenant-admin` | Configure tenant settings, manage user roster, inspect data connectors, view portfolio KPIs. |
| `underwriter` | Single Tenant (`tenant-ssr-industries`) | `/dashboard/underwriter` | View decision queue, review explainable AI (SHAP) attributions, submit final credit decisions. |
| `credit_officer` | Single Tenant (`tenant-ssr-industries`) | `/dashboard/loan-portfolio` | Initiate document uploads, trigger AI analysis pipeline, review portfolio applications. |

---

## 3. Database Seeding Specifications (MongoDB)

To initialize the MongoDB database, populate the `tenants` and `users` collections with the following JSON documents.

### A. `tenants` Collection Seeding

```json
[
  {
    "id": "tenant-swiztek",
    "name": "Swiztek",
    "contactEmail": "ops@swiztek.com",
    "volume": "Platform Operator",
    "policy": "Global Risk Policy Orchestration",
    "status": "active",
    "createdAt": { "$date": "2026-07-12T00:00:00Z" }
  },
  {
    "id": "tenant-ssr-industries",
    "name": "SSR Industries",
    "contactEmail": "admin@ssrindustries.com",
    "volume": "100 - 500 applications/month",
    "policy": "Commercial & SME Lending",
    "status": "active",
    "createdAt": { "$date": "2026-07-12T00:00:00Z" }
  }
]
```

### B. `users` Collection Seeding

```json
[
  {
    "uid": "usr_super_admin_swiztek_01",
    "email": "admin@swiztek.com",
    "password": "SwiztekPass2026",
    "displayName": "Grish",
    "role": "super_admin",
    "tenantId": "tenant-swiztek",
    "createdAt": { "$date": "2026-07-12T00:00:00Z" }
  },
  {
    "uid": "usr_tenant_admin_ssr_01",
    "email": "manager@ssrindustries.com",
    "password": "SSRAdminPass2026",
    "displayName": "Godfrey",
    "role": "tenant_admin",
    "tenantId": "tenant-ssr-industries",
    "createdAt": { "$date": "2026-07-12T00:00:00Z" }
  },
  {
    "uid": "usr_underwriter_ssr_01",
    "email": "underwriter@ssrindustries.com",
    "password": "SSRUwPass2026",
    "displayName": "Girijesh",
    "role": "underwriter",
    "tenantId": "tenant-ssr-industries",
    "createdAt": { "$date": "2026-07-12T00:00:00Z" }
  },
  {
    "uid": "usr_credit_officer_ssr_01",
    "email": "officer@ssrindustries.com",
    "password": "SSRCoPass2026",
    "displayName": "TheOrionGD",
    "role": "credit_officer",
    "tenantId": "tenant-ssr-industries",
    "createdAt": { "$date": "2026-07-12T00:00:00Z" }
  }
]
```

---

## 4. Firebase Authentication Setup

To configure these credentials in your Firebase Auth instance:

### A. Manual Console Provisioning
1. Navigate to the **Firebase Console** -> **Build** -> **Authentication** -> **Users**.
2. Click **Add User** and register the following default testing credentials:

| Email | Password | Display Name (Setup after registration) | Target Role Mapping |
|---|---|---|---|
| `admin@swiztek.com` | `SwiztekPass2026` | Grish | Super Admin |
| `manager@ssrindustries.com` | `SSRAdminPass2026` | Godfrey | Tenant Admin |
| `underwriter@ssrindustries.com` | `SSRUwPass2026` | Girijesh | Underwriter |
| `officer@ssrindustries.com` | `SSRCoPass2026` | TheOrionGD | Credit Officer |

### B. Automated Profile Synchronization Flow
When a user signs in through the `/login` portal, the frontend parses their authentication token and dispatches their credentials to the backend:

```http
POST /api/users/sync
Content-Type: application/json

{
  "uid": "firebase_auth_uid",
  "email": "user@ssrindustries.com",
  "displayName": "Godfrey",
  "role": "tenant_admin",
  "tenantId": "tenant-ssr-industries"
}
```
This sync flow updates the MongoDB `users` collection dynamically, maintaining MongoDB as the single source of truth for custom application permissions.

---

## 5. Security & Session Headers

All dashboard views pass HTTP headers on API transactions to guarantee tenant-level partition security:

```http
x-tenant-id: tenant-ssr-industries
x-user-role: underwriter
x-user-uid: usr_underwriter_ssr_01
```

MongoDB queries are automatically filtered using the request context:
```javascript
db.applications.find({ "tenantId": "tenant-ssr-industries" })
```
This partition logic ensures client data isolation across the entire platform.


----


To deploy the **IntelliCredit Risk Engine** backend on **Render**, you should set it up as a **Web Service**. Here are the exact configurations and settings to apply in the Render dashboard:

### 1. Create a New Web Service
1. Log in to [Render](https://dashboard.render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository (`TheOrionGD/IntelliCredit-RiskEngine`).

### 2. Configure Service Settings
Under the settings form, configure the following values:

| Field | Configuration Value |
| :--- | :--- |
| **Name** | `intellicredit-backend` |
| **Language / Runtime** | `Node` |
| **Branch** | `main` |
| **Region** | Select a region close to your MongoDB database (e.g., `Singapore` or `Oregon`) |
| **Build Command** | `npm install` |
| **Start Command** | `npx tsx server.ts` |

> [!NOTE]
> Since the project uses the `tsx` package to execute TypeScript directly without compiling to JS, the start command `npx tsx server.ts` is the most direct and stable choice for Node environments on Render.

---

### 3. Add Environment Variables
Scroll down to the **Environment Variables** section and add the following keys from your `.env` configuration:

1. **`MONGODB_URI`**: (Required) Your MongoDB connection string.
2. **`GROQ_API_KEY`**: (Required) Your Groq key for LLM-based parsing and analysis.
3. **`GEMINI_API_KEY`**: (Required) Your Google Gemini API key.
4. **`VITE_FIREBASE_API_KEY`**: (Required) Firebase configuration key used by the sync API.
5. **`PORT`**: Render binds to the port automatically, but you can explicitly specify `3466` to match local API configs.