# Full-stack Interview Prep: .NET + React

This folder contains a small end-to-end app designed for interview prep.
It includes a .NET 8 minimal API and a React + TypeScript client.

## What you build

Recording Manager: track learning sessions and practice common interview
patterns (CRUD, filtering, pagination, validation, error handling).

## Project structure

- `server/` - .NET 8 minimal API
- `client/` - React + TypeScript + Vite
- `FullStackInterview.sln` - solution file for the API project

## Running locally

### 1) API

```
cd server
dotnet restore
dotnet run
```

API: `http://localhost:5135`
Swagger: `http://localhost:5135/swagger`

### 2) Client

```
cd client
npm install
npm run dev
```

Client: `http://localhost:5173`

## Environment

- `VITE_API_BASE_URL` (client) default: `http://localhost:5135`

## API endpoints

- `GET /api/recordings` (supports `q`, `status`, `page`, `pageSize`,
  `sortBy`, `sortDir`)
- `GET /api/recordings/{id}`
- `POST /api/recordings`
- `PUT /api/recordings/{id}`
- `DELETE /api/recordings/{id}`
- `GET /api/recordings/stats`

## Suggested interview exercises

- Replace the in-memory repository with EF Core + SQLite.
- Add auth (JWT) and role-based endpoints.
- Add unit and integration tests.
- Add optimistic UI updates in React.
- Add server-side validation with FluentValidation.
- Add background job to auto-archive older recordings.

## Legacy project

The original SharePoint Framework sample was moved to `spfx-existing/`
to keep this full-stack project at the repository root.
