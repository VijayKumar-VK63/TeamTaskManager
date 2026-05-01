# TeamTaskManager (MERN-style)

This repository contains a minimal full-stack app: Express + MongoDB backend and a React frontend.

Quick start (from repo root):

Backend:

```powershell
cd backend
npm install
copy .env.example .env
# edit .env to set MONGO_URI and JWT_SECRET
npm run dev
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

APIs:
- `POST /api/auth/signup` — name,email,password
- `POST /api/auth/login` — email,password
- `GET /api/projects` — list projects
- `POST /api/projects` — create project (Admin)
- `GET /api/tasks` — list tasks
- `POST /api/tasks` — create task
