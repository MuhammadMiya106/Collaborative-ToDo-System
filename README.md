# Taskflow — Collaborative To-Do Management System

A full-stack task management application built with React, Express, MongoDB and JWT authentication. Users can register, sign in, and create, view, edit, complete and delete their own tasks.

## Features

- Signup and login with password hashing (bcrypt) and signed JWTs.
- Protected frontend dashboard and protected task API endpoints.
- Per-user task ownership: users cannot read or modify another user's tasks.
- Create, read, update, complete and delete tasks.
- Server-side validation and meaningful HTTP status codes.
- Loading skeletons, search, filters, confirmation prompts and notification messages.
- Helmet security headers, CORS configuration and authentication rate limiting.

## Requirements

- Node.js 20 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- npm

## Run locally

Open two terminals from the repository root.

### 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env`. Set `MONGODB_URI` and replace `JWT_SECRET` with a long, random secret (at least 32 characters). Keep `.env` private; never commit it.

```bash
npm run dev
```

The API starts at `http://localhost:5000`. Check `http://localhost:5000/api/health` to verify it is running. MongoDB creates the `collaborative_todo` database and its collections automatically when the first user/task is saved.

### 2. Frontend

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` if you need to change the API address. Then run:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Create an account, sign in and add tasks.

## Environment variables

### Backend (`backend/.env`)

| Variable | Purpose |
|---|---|
| `PORT` | Express port (default 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `JWT_EXPIRES_IN` | Token lifetime (default `1d`) |
| `CLIENT_ORIGIN` | Allowed frontend origin |

### Frontend (`frontend/.env`)

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | API base URL, default `http://localhost:5000/api` |

## API reference

All task routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description | Success |
|---|---|---|---|
| POST | `/api/auth/signup` | Create account | 201 |
| POST | `/api/auth/login` | Authenticate | 200 |
| GET | `/api/tasks` | List signed-in user's tasks | 200 |
| POST | `/api/tasks` | Create task | 201 |
| GET | `/api/tasks/:id` | Get one owned task | 200 |
| PUT | `/api/tasks/:id` | Update task fields | 200 |
| PATCH | `/api/tasks/:id/complete` | Toggle completion | 200 |
| DELETE | `/api/tasks/:id` | Delete owned task | 200 |
| GET | `/api/health` | Health check | 200 |

Example task payload:

```json
{
  "title": "Prepare project presentation",
  "description": "Complete the slides and rehearse.",
  "dueDate": "2026-12-28"
}
```

## Suggested verification checklist

- [ ] Signup with valid details; confirm a user is stored in MongoDB.
- [ ] Reject a duplicate email and a password shorter than 8 characters.
- [ ] Login with correct details; verify a JWT is returned.
- [ ] Open `/dashboard` while signed out; verify redirect to `/login`.
- [ ] Create a task and verify it appears after refreshing the page.
- [ ] Edit the title/description/due date and verify persistence.
- [ ] Toggle completion and verify `isCompleted` changes in MongoDB.
- [ ] Delete a task; verify the UI removes it only after server success.
- [ ] Sign in as a second user and verify the first user's tasks are not visible.
- [ ] Stop the backend and verify a readable error message appears.

## GitHub submission

Create a **public** repository on your own GitHub account. From this project root:

```bash
git init
git add .
git commit -m "Build JWT-secured collaborative todo application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/collaborative-todo-system.git
git push -u origin main
```

Replace the URL with your real repository URL. Check that `.env` files are not staged. Only `.env.example` files should be committed.

## Screenshots and report

Use `docs/REPORT_TEMPLATE.md` as the report outline. Capture your own screenshots after running the project: signup/login, dashboard, create/edit task, completion/deletion, backend source, MongoDB records, and API responses. Do not present placeholder screenshots as actual test evidence.

## Security note

This is an educational starter project, not a security-audited production deployment. The access token is held only in JavaScript memory for this demo, so a page refresh requires the user to sign in again. This avoids persistent browser storage, but JavaScript-accessible tokens can still be exposed by cross-site scripting (XSS). A production deployment should consider secure, HttpOnly, SameSite cookies with CSRF protections, HTTPS, stronger operational monitoring and managed secrets.
