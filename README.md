# Smart Campus starter

A first-run starter for a student campus dashboard. It includes a Next.js
frontend, a Mongoose-backed Express API, and clearly fictional sample student
details. The sample profile is in-memory; user CRUD endpoints use MongoDB.
This starter does not include authentication.

## Run locally

Use two terminals from the repository root.

### 1. Start the API

Start a local MongoDB service, or use a MongoDB Atlas connection URI. Copy the
example environment file once; if `server\.env` already exists, add
`MONGODB_URI` to it without replacing your existing local settings.

```powershell
if (-not (Test-Path server\.env)) { Copy-Item server\.env.example server\.env }
Set-Location server
npm.cmd install
npm.cmd run dev
```

The API connects to MongoDB before listening on `http://localhost:4000`. Check
`http://localhost:4000/api/health` and
`http://localhost:4000/api/users/demo`.

### 2. Start the frontend

```powershell
if (-not (Test-Path client\.env.local)) { Copy-Item client\.env.example client\.env.local }
Set-Location client
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`. If the API is running, the dashboard shows
“API connected” and loads its sample profile from the backend. If it is not
running, the dashboard stays available in demo preview mode.

## Verify

```powershell
Set-Location server
npm.cmd test
npm.cmd run build

Set-Location ..\client
npm.cmd run lint
npm.cmd run build
```

## Basic API

The starter includes these user endpoints:

- `GET /api/users` — list users
- `POST /api/users` — create a user
- `GET /api/users/:userId` — get a user by MongoDB ID
- `PATCH /api/users/:userId` — update one or more profile fields
- `DELETE /api/users/:userId` — delete a user
- `GET /api/users/demo` — get the frontend's sample profile

Create requests require `fullName` and `email`; updates accept one or more
profile fields. Optional fields are `role` (`Student`, `Faculty`, `Staff`, or
`Admin`), `studentId`, `department`, `program`, `semester`, and `campus`. The
API health response reports the current MongoDB connection state. The example
user model is intentionally small; add authentication and production-grade
access controls before using real student information.

For `POST /api/users`, send JSON such as:

```json
{
  "fullName": "Jamie Rivera",
  "email": "jamie@example.edu",
  "role": "Student",
  "studentId": "SC-2026-0100",
  "department": "Computer Science"
}
```

Use the returned MongoDB `_id` for the individual GET, PATCH, and DELETE routes.

The frontend lives in `client/` and is included directly in this repository.
Commit and push from the repository root to publish both the frontend and API.
