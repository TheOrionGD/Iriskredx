# Contributing Guidelines — Iriskredx

Thank you for your interest in contributing to **Iriskredx**.

## 1. Prerequisites
- Node.js 18+ and npm 9+
- MongoDB instance (local or Atlas)

## 2. Development Setup
```bash
git clone https://github.com/TheOrionGD/Iriskredx.git
cd Iriskredx
npm install
npm install --prefix backend
cp .env.example .env
npm run dev
```

## 3. Verification Before Submitting
Run TypeScript type-checking and production build verification:
```bash
npm run lint
npm run build
```

## 4. Pull Request Process
1. Create a feature branch from `main` (e.g., `feat/short-description` or `fix/short-description`).
2. Keep changes focused and update relevant documentation (`README.md`, `API_DOCUMENTATION.md`, etc.) if behavior changes.
3. Submit a pull request with a clear description of the change.
