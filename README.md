# Smart Campus starter

A first-run starter for a student campus dashboard. It includes a Next.js
frontend, a small Express API, and clearly fictional sample student details.
The demo profile is in-memory only; there is no authentication or database yet.

## Run locally

Use two terminals from the repository root.

### 1. Start the API

```powershell
if (-not (Test-Path server\.env)) { Copy-Item server\.env.example server\.env }
Set-Location server
npm.cmd install
npm.cmd run dev
```

The API listens on `http://localhost:4000`. Check
`http://localhost:4000/api/health` and `http://localhost:4000/api/users/demo`.

### 2. Start the frontend

```powershell
if (-not (Test-Path smart-campus\.env.local)) { Copy-Item smart-campus\.env.example smart-campus\.env.local }
Set-Location smart-campus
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

Set-Location ..\smart-campus
npm.cmd run lint
npm.cmd run build
```

The API provides `GET /api/health` and `GET /api/users/:userId`. Replace the
demo service with a database and real identity provider before using real
student information.
