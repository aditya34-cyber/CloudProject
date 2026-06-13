# Architecture

CollabFlow uses a **layered backend** (Controller → Service → Repository → Model) and a **Next.js App Router frontend** that talks to it over HTTPS/JSON.

```text
┌──────────────────────────────────────────────────────────────────────┐
│                            Browser                                   │
└──────────────────────┬───────────────────────────────────────────────┘
                       │ HTTPS
            ┌──────────▼───────────┐
            │ Next.js (Vercel)     │  React Query · Zustand · Tailwind
            └──────────┬───────────┘
                       │ JSON / Bearer JWT + httpOnly refresh cookie
            ┌──────────▼───────────┐
            │ Express API (Render) │  Helmet · CORS · Rate-limit · Zod
            │ ─────────────────── │
            │ Controllers          │  HTTP boundary
            │ Services             │  business rules
            │ Repositories         │  data access
            │ Mongoose Models      │
            └──┬─────────┬─────────┘
               │         │
       ┌───────▼──┐  ┌───▼────────┐  ┌──────────────┐
       │ Mongo    │  │ S3 / R2    │  │ SMTP / Resend│
       │ Atlas    │  │ Uploads    │  │ Mail         │
       └──────────┘  └────────────┘  └──────────────┘
```

## Principles

- **SOLID**: each service has one reason to change; repositories invert the dependency on Mongoose.
- **MVC**: controllers handle HTTP, services own behavior, models own persistence.
- **Repository pattern** isolates query details and makes services unit-testable.
- **Centralized error middleware** turns `ApiError`, Zod, and Mongoose errors into consistent JSON.
- **Configuration via env** validated with Zod at startup — the process refuses to boot with bad config.
- **Stateless API** behind a load balancer — refresh tokens are stored hashed in Mongo, so any instance can rotate them.

## Request lifecycle

1. Browser sends request with `Authorization: Bearer <access>` and the `refresh_token` cookie.
2. `helmet`, `cors`, `cookieParser`, `morgan`, `rateLimiter` run.
3. Router dispatches to controller; `requireAuth` + `requireRole` enforce RBAC.
4. `validate(schema)` runs the Zod schema against `req.body`.
5. Controller delegates to service; service calls repositories; repositories return plain data.
6. Errors bubble to the central `errorHandler` and become typed JSON responses.
