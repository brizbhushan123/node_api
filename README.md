# 2iAgency API — Modernized

Enterprise-grade Node.js/TypeScript REST API for threat assessment and case management. Upgraded from the legacy 2iagency-2026 to modern production standards.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js 20 LTS |
| Language | TypeScript 5.x |
| Framework | Express 4.x |
| Database | MongoDB 7 via Mongoose 8 |
| Auth | JWT (jsonwebtoken 9) + Passport |
| Validation | Zod |
| Logging | Winston + Daily Rotate |
| Security | Helmet, CORS, express-rate-limit, express-mongo-sanitize |
| Payments | Stripe 16 |
| Push Notifications | Firebase Admin SDK 12 |
| Email | Nodemailer |
| Testing | Jest + Supertest |
| DevOps | Docker, Docker Compose, PM2 |
| API Docs | Swagger UI (OpenAPI 3.0) |

---

## Project Structure

```
modernized-api/
├── src/
│   ├── app.ts                    # Express app factory
│   ├── server.ts                 # HTTP server bootstrap
│   ├── config/
│   │   ├── env.ts                # Zod-validated environment variables
│   │   ├── database.ts           # Mongoose connection
│   │   ├── logger.ts             # Winston logger
│   │   ├── passport.ts           # JWT passport strategy
│   │   ├── multer.ts             # File upload configurations
│   │   └── swagger.ts            # OpenAPI spec
│   ├── constants/
│   │   ├── roles.ts              # UserRole enum
│   │   ├── status.ts             # Status enums (Account, Case, etc.)
│   │   └── messages.ts           # Standard response messages
│   ├── models/                   # Mongoose schemas with TypeScript interfaces
│   │   ├── auth.model.ts
│   │   ├── profile.model.ts
│   │   ├── register-case.model.ts
│   │   ├── register-case-notes.model.ts
│   │   ├── category.model.ts
│   │   ├── threat-type.model.ts
│   │   ├── expense.model.ts
│   │   ├── mileage.model.ts
│   │   ├── todo.model.ts
│   │   ├── notification.model.ts
│   │   ├── subscription.model.ts
│   │   ├── subscription-plan.model.ts
│   │   └── setting.model.ts
│   ├── repositories/             # Data access layer (Repository Pattern)
│   │   ├── base.repository.ts    # Generic CRUD + paginate
│   │   ├── auth.repository.ts
│   │   ├── profile.repository.ts
│   │   ├── case.repository.ts
│   │   └── subscription.repository.ts
│   ├── services/                 # Business logic layer
│   │   ├── auth.service.ts
│   │   ├── profile.service.ts
│   │   ├── case.service.ts
│   │   ├── employee.service.ts
│   │   ├── subscription.service.ts
│   │   ├── dashboard.service.ts
│   │   ├── expense.service.ts
│   │   ├── mileage.service.ts
│   │   ├── todo.service.ts
│   │   ├── category.service.ts
│   │   ├── email.service.ts
│   │   └── notification.service.ts
│   ├── controllers/              # HTTP request handlers
│   │   ├── auth.controller.ts
│   │   ├── profile.controller.ts
│   │   ├── case.controller.ts
│   │   ├── employee.controller.ts
│   │   ├── subscription.controller.ts
│   │   ├── dashboard.controller.ts
│   │   ├── expense.controller.ts
│   │   ├── mileage.controller.ts
│   │   ├── todo.controller.ts
│   │   └── category.controller.ts
│   ├── routes/
│   │   └── v1/                   # Versioned API routes
│   │       ├── index.ts          # Route aggregator
│   │       ├── auth.routes.ts
│   │       ├── profile.routes.ts
│   │       ├── case.routes.ts
│   │       ├── employee.routes.ts
│   │       ├── subscription.routes.ts
│   │       ├── dashboard.routes.ts
│   │       ├── expense.routes.ts
│   │       ├── mileage.routes.ts
│   │       ├── todo.routes.ts
│   │       ├── category.routes.ts
│   │       ├── notification.routes.ts
│   │       └── common.routes.ts
│   ├── middlewares/
│   │   ├── auth.middleware.ts    # JWT auth, role guards, subscription check
│   │   ├── error.middleware.ts   # Global error handler
│   │   ├── rate-limit.middleware.ts
│   │   ├── validate.middleware.ts # Zod request validation
│   │   └── audit.middleware.ts   # Request audit logging
│   ├── validators/               # Zod schemas per domain
│   ├── utils/
│   │   ├── app-error.ts          # Custom error class
│   │   ├── response.ts           # Standardised API responses + pagination
│   │   ├── async-handler.ts      # Express async wrapper
│   │   ├── jwt.ts                # JWT sign/verify helpers
│   │   ├── otp.ts                # Secure OTP/token generation
│   │   └── slug.ts               # URL slugify helper
│   ├── jobs/
│   │   └── cleanup.job.ts        # Cron jobs (notification cleanup)
│   └── docs/
│       └── email-templates/      # Handlebars email HTML templates
├── tests/
│   ├── setup.ts                  # Jest global setup
│   ├── unit/                     # Unit tests
│   └── api/                      # API/integration tests
├── scripts/
│   ├── seed.ts                   # Database seeder
│   └── migrate.ts                # Data migration script
├── uploads/                      # Local file storage (profile, cases, etc.)
├── logs/                         # Rotating log files
├── Dockerfile
├── docker-compose.yml
├── pm2.config.js
└── .env.example
```

---

## Quick Start

### 1. Prerequisites

- Node.js 20 LTS
- MongoDB 7 (local or Atlas)
- npm 10+

### 2. Installation

```bash
# Clone and navigate to the project
cd 2iagency-2026

# Install dependencies
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env with your values
```

### 3. Development

```bash
# Start in watch mode
npm run dev

# The server starts at http://localhost:8082
# Swagger UI: http://localhost:8082/api-docs
# Health check: http://localhost:8082/ping
```

### 4. Build for Production

```bash
npm run build
npm start
```

### 5. Seed Database

```bash
npm run seed
# Creates admin@incursus.co / Admin@12345
# Adds default subscription plans, categories, threat types
```

---

## Testing

```bash
# Run all tests
npm test

# Unit tests only
npm run test:unit

# API tests only (requires running server & DB)
# npm run test:integration

# Coverage report
npm run test:coverage
```

---

## Docker

```bash
# Production build
docker build -t 2iagency-2026 .

# Run with docker-compose (includes local MongoDB)
docker-compose --profile local up -d

# Production (external MongoDB)
docker-compose up -d
```

---

## PM2 (Process Manager)

```bash
# Build first
npm run build

# Start with PM2 cluster mode
pm2 start pm2.config.js --env production

# Monitor
pm2 monit

# View logs
pm2 logs 2iagency-2026
```

---

## API Reference

All endpoints are prefixed with `/api/v1`.

### Authentication
All authenticated routes require header: `Authorization: jwt <token>`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/sign-up` | No | Register user |
| POST | `/auth/sign-in` | No | Login |
| POST | `/auth/forgot-password` | No | Request password reset |
| POST | `/auth/setup-new-password` | No | Complete password reset |
| GET | `/auth/verify-email/:token` | No | Verify email |
| POST | `/auth/verify-otp` | No | Verify OTP |
| POST | `/auth/resend-otp` | No | Resend OTP |
| POST | `/auth/change-password` | Yes | Change password |

### Profile
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/profile` | Get current profile |
| PUT | `/profile` | Update profile |
| PUT | `/profile/picture` | Upload profile picture |
| PUT | `/profile/device-token` | Update FCM token |
| GET | `/profile/subscription-info` | Get subscription details |
| GET | `/profile/logout` | Logout |
| DELETE | `/profile` | Delete account |

### Cases
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cases` | List cases (paginated) |
| POST | `/cases` | Create case |
| POST | `/cases/withdraw-registered-cases` | Withdraw case |
| POST | `/cases/registered-cases-draft` | Move to draft |
| POST | `/cases/assign-company-user` | Assign case |
| POST | `/cases/add-notes` | Add case notes |
| POST | `/cases/actors/add-instigator` | Add instigator |
| POST | `/cases/actors/add-victim` | Add victim |

### Employees
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employee` | List employees |
| POST | `/employee` | Add employee |
| PUT | `/employee/:employeeId` | Update employee |
| PUT | `/employee/update-status/:employeeAuthId` | Update status |
| DELETE | `/employee` | Delete employee |
| GET | `/employee/users` | Get all users |

### Subscriptions
| Method | Endpoint | Auth Role | Description |
|--------|----------|-----------|-------------|
| GET | `/subscription` | Public | List plans |
| POST | `/subscription` | Admin | Create plan |
| POST | `/subscription/buy` | Any | Buy subscription |
| POST | `/subscription/cancel` | Any | Cancel subscription |
| GET | `/subscription/subscriber` | Admin | List subscribers |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/dashboard` | User stats |
| GET | `/dashboard/admin-stats` | Admin stats |
| GET | `/dashboard/case-stats` | Case statistics |

### Expenses / Mileage / Todos
Standard CRUD with pagination. See Swagger UI for full schema.

---

## Environment Variables

See `.env.example` for the full list. Critical ones:

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `ACCESS_TOKEN_SECRET` | JWT signing secret (min 32 chars) |
| `REFRESH_TOKEN_SECRET` | Refresh token secret (min 32 chars) |
| `BEARER_TOKEN` | Service-to-service auth token |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `FIREBASE_PROJECT_ID` | Firebase project for FCM |

---

## Security Features

- **Helmet** — sets 14 security HTTP headers
- **CORS** — restricted to known origins
- **Rate Limiting** — global (100 req/15 min), auth (10 req/15 min), strict (5 req/min)
- **Input Sanitization** — MongoDB operator injection prevention
- **Zod Validation** — strict schema validation on all inputs
- **JWT Best Practices** — HS256, separate access/refresh secrets, configurable expiry
- **Password Hashing** — bcryptjs with cost factor 12
- **File Upload** — mime-type whitelist, size limits, UUID filenames
- **Non-root Docker** — runs as nodejs user (UID 1001)
- **Graceful Shutdown** — handles SIGTERM/SIGINT cleanly

---

## Logging

Logs are written to `./logs/` with daily rotation (30-day retention, gzip compressed):

- `app-YYYY-MM-DD.log` — all application logs (info+)
- `error-YYYY-MM-DD.log` — error logs only
- Console output in development with colours

Audit logs include: method, URL, status code, duration, user ID, IP.

---

## Contributing

1. Create a feature branch
2. Write tests for new functionality
3. Run `npm test` and `npm run lint`
4. Submit a pull request
