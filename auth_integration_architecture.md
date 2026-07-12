# Firebase Auth & MongoDB Integration Architecture

This document explains the synchronization flow between **Firebase Authentication** and **MongoDB** inside the **IntelliCredit Risk Engine** developed by **Swiztek**.

---

## 1. Architectural Roles

Our system decouples authentication credentials from organizational profile metadata:

```
┌──────────────────────────────────────┐        ┌──────────────────────────────────────┐
│        FIREBASE AUTHENTICATION       │        │          MONGODB DATA STORE          │
├──────────────────────────────────────┤        ├──────────────────────────────────────┤
│  - Hashed Passwords & Sign-In Rails  │        │  - Custom Tenant Identifiers         │
│  - Google OAuth Handshakes           │  Sync  │  - assigned System Roles             │
│  - Phone OTP SMS verification        ├───────►│  - User Metadata & Profiles          │
│  - Session Token Signing & Refresh   │  (UID) │  - Credit Applications & Portfolios  │
│  - JWT Verification Gateway          │        │  - Immutable Audit Logs              │
└──────────────────────────────────────┘        └──────────────────────────────────────┘
```

---

## 2. Dynamic Registration Flow

When a new user registers on the portal, the synchronization is handled asynchronously via a client-side listener and a backend synchronization gateway:

```
[ User Register Form ]
         │
         ├── 1. Store Pending Role & Tenant ID in memory (window._pendingRole / window._pendingTenantId)
         ▼
[ Firebase Client SDK ]
         │
         ├── 2. Create User Account (createUserWithEmailAndPassword)
         ▼
[ onAuthStateChanged Listener ] (AuthContext.tsx)
         │
         ├── 3. Firebase Auth succeeds and returns user credential profile
         ▼
[ POST /api/users/sync ] (Express API endpoint)
         │
         ├── 4. Extracts Firebase UID, Email, and memory-stored Role/Tenant parameters
         ▼
[ MongoDB users Collection ]
         └── 5. Saves user metadata linked to the unique Firebase UID (Single Source of Truth)
```

### Flow Walkthrough:
1. **Capture Metadata:** The registration form saves the selected role (e.g., `tenant_admin` or `underwriter`) and target organization (e.g., `tenant-ssr-industries`) into memory parameters `window._pendingRole` and `window._pendingTenantId`.
2. **Firebase Creation:** The client calls Firebase Client SDK `createUserWithEmailAndPassword` to register the credentials.
3. **State Observer:** Firebase triggers the observer hook `onAuthStateChanged(auth, callback)`.
4. **Sync Dispatch:** If a user is logged in, the callback intercepts the session, gathers properties (`uid`, `email`, `displayName`, `phoneNumber`), appends the memory-stored metadata, and dispatches them to `/api/users/sync`.
5. **MongoDB Ingestion:** The Express server checks if the UID exists in MongoDB. If not, it saves the new document in the `users` collection.

---

## 3. Session & Cross-Device Sign-In Flow

When an existing user signs in from a new device or opens a new browser window, the synchronization handles the session creation without duplications:

```
[ New Device / New Session Login ]
         │
         ▼
[ Firebase Client SDK ]
         │
         ├── 1. Authenticate credentials (via Email/Password, Google, or OTP)
         ▼
[ onAuthStateChanged Listener ]
         │
         ├── 2. Extracts authenticated user's Firebase UID
         ▼
[ POST /api/users/sync ]
         │
         ├── 3. Checks MongoDB: users.findOne({ uid: FirebaseUID })
         │      - Profile is retrieved from database (role, tenantId matching SSR Industries)
         │      - Server updates only "lastLogin" timestamp
         ▼
[ Client Session Storage ]
         └── 4. Injects headers x-tenant-id and x-user-role into session memory
```

### How Cross-Device Session Sync Works:
1. **Credentials Validation:** The user enters credentials on the new device. Firebase verifies the account and issues a temporary JWT session token.
2. **Authentication State Activation:** The client-side observer `onAuthStateChanged` catches the state update, extracting the user's `uid`.
3. **Database Check:** The client dispatches the profile details to `/api/users/sync`. The backend queries the MongoDB collection:
   ```typescript
   const existingUser = await collection.findOne({ uid: firebaseUid });
   ```
4. **Update Session Context:**
   - Because the profile exists in MongoDB, the server skips creating a new profile.
   - It updates only the `lastLogin` timestamp.
   - The API returns the profile details containing the role and `tenantId` registered on the previous device.
5. **Enforce Isolation:** The client receives the data, updates `sessionStorage` (setting `tenantId`, `role`, and `uid`), and directs the user to their customized workspace layout.

---

## 4. Secure Session Terminations (Logout)

When the user logs out, session state is cleared to ensure zero-trust access:

```
[ User Clicks Sign Out ]
         │
         ▼
[ Firebase Client SDK ]
         │
         ├── 1. Terminate Firebase session (signOut(auth))
         ▼
[ onAuthStateChanged Observer ]
         │
         ├── 2. Callback receives null user state
         ▼
[ Client-Side Session Flush ]
         └── 3. Clears context state and removes sessionStorage keys (tenantId, role, uid)
```

Any subsequent API requests to the Express server will be missing authorization headers, causing backend middlewares to reject requests.
