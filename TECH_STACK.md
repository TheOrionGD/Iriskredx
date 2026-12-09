# Technology Stack Documentation — Iriskredx

## 1. Programming Languages
- **TypeScript (`~5.8.2`):** Used across both frontend (`src/`) and backend (`backend/`).

## 2. Frontend Frameworks and Libraries
| Technology | Version | Purpose |
|---|---|---|
| React / React DOM | `^19.0.0` | Component-based UI |
| Vite | `^6.2.0` | Dev server (port `3000`) and production bundler |
| Tailwind CSS | `^4.1.14` | Utility-first styling via `@tailwindcss/vite` |
| React Router DOM | `^7.18.1` | Client-side routing and role guards |
| Recharts | `^3.8.0` | Risk and portfolio charts |
| Three.js / R3F / Drei | `^0.183.2` / `^9.5.0` / `^10.7.7` | 3D visual elements |
| Motion | `^12.23.24` | UI animations |
| Lucide React | `^0.546.0` | Iconography |

## 3. Backend, Database, Auth & AI
| Technology | Version | Purpose |
|---|---|---|
| Express | `^4.21.2` | REST API server (`backend/server.ts`, default port `5000`) |
| MongoDB | `^7.5.0` | Document database (`backend/database.ts`) |
| Firebase | `^12.16.0` | Client-side authentication (`src/lib/firebase.ts`) |
| `@google/genai` | `^1.29.0` | AI analysis dependency in `backend/package.json` |
| Groq API | — | LLM inference in `backend/groq.ts` (`GROQ_API_KEY`, `GROQ_MODEL`) |
| `tsx` | `^4.21.0` | TypeScript execution for backend and dev scripts |

## 4. Infrastructure and Deployment
- **Vercel (`vercel.json`):** Hosts the Vite SPA and rewrites `/api/(.*)` to `https://iriskredx-backend.onrender.com/api/$1`.
- **Render:** Target host for the Express backend.

## 5. Related Documents
- [README.md](README.md) | [ARCHITECTURE.md](ARCHITECTURE.md) | [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)
