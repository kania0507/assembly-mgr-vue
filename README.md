Assembly Manager (Vue + Node.js + Prisma)



A fullstack application for managing:



products

assembly lines

workstations

allocations (workstation ↔ assembly line)



Built with Vue 3 + Pinia + Vite (frontend) and Node.js + Express + Prisma (backend), with proper authentication and security mechanisms.



\*\* Tech Stack

Frontend

Vue 3 (Composition API)

Pinia (state management)

Vite

Axios

Vue Toastification (notifications)

Backend

Node.js

Express

Prisma ORM

PostgreSQL / MySQL (depending on your setup)

Security

JWT authentication (access + refresh)

HttpOnly cookies

CSRF protection (csurf)

Helmet (security headers)

Rate limiting

Input validation (zod)

Input sanitization (custom middleware)

Role-based access control (RBAC)



\*\* Security Overview



The app implements several production-level security practices:



\- Authentication

JWT stored in HttpOnly cookies

Refresh token flow (/auth/refresh)

Protected routes using middleware (authenticateToken)

\- Authorization (RBAC)

Roles:

USER → read-only access

ADMIN → full CRUD access



\- CSRF Protection

CSRF token stored in cookie

Sent via X-CSRF-Token header

Required for:

POST

PUT

DELETE

\- Input Protection

Validation via Zod

Sanitization middleware (sanitizeInput)

\- HTTP Security

helmet() → secure headers

cors() with credentials

express-rate-limit → API protection



\*\* Installation

1\. Clone repo

git clone <your-repo>

cd assembly-mgr-vue



2\. Backend setup

cd backend

npm install

Environment variables (.env)

DATABASE\_URL=

JWT\_SECRET=

REFRESH\_TOKEN\_SECRET=

Prisma

npx prisma migrate dev

npx prisma generate

Run backend

npm run dev



Backend runs on:



http://localhost:3000



3\. Frontend setup

cd frontend

npm install

npm run dev



Frontend runs on:



http://localhost:5173



\* Authentication Flow

User logs in → receives cookies

Frontend calls /api/csrf

CSRF token attached to every request

On 401:

/auth/refresh is called automatically

retry original request



\* Important Notes

1\. Deleting resources

Some deletes return 400 if relations exist

(e.g. product with assembly lines)

2\. CSRF

Must call /api/csrf before mutating requests

3\. Roles

Backend expects:

role: "USER" | "ADMIN"



\* Future Improvements

Pagination on all resources

Sorting UI

Better error boundary handling

Role-based UI guards (frontend)

Docker setup

HTTPS + secure cookies (secure: true)

Audit logs

Tests



