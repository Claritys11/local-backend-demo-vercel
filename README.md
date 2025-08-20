# local-backend-demo — Vercel version

Env vars: ADMIN_TOKEN, DATABASE_URL, (optional) PGSSLMODE=require.
Init: /api/init?token=<ADMIN_TOKEN>
Submit: POST /api/submit
Admin: GET /api/submissions (header x-admin-token)
