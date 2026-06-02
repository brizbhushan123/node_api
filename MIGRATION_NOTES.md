# Migration Notes: 2iagency-2026 → modernized-api

This document captures every significant change, the reason for it, and the resulting improvements.

---

## 1. Language & Runtime

| Before | After | Why |
|--------|-------|-----|
| JavaScript (CommonJS) | TypeScript 5 (CommonJS output) | Compile-time type safety, IDE autocompletion, catches whole classes of bugs before runtime |
| Node.js (unspecified, ~14) | Node.js 20 LTS | Active security support, native `crypto.randomInt`, V8 improvements, performance gains |
| `fs` listed as npm package | Native `fs` module | `fs@0.0.1-security` is a placeholder shim — always use Node's built-in |

**Performance gain:** TypeScript's strict mode forces correct typing of all Mongoose queries, eliminating entire categories of runtime type errors that caused 500 errors in production.

---

## 2. Package Upgrades

| Package | Old Version | New Version | Why Changed |
|---------|-------------|-------------|-------------|
| `mongoose` | 4.5.10 (2016) | 8.5.x | v4 is EOL; v8 uses native Promises natively, drops callbacks, fixes 40+ CVEs, adds connection pooling improvements |
| `express` | 4.14.0 | 4.19.x | Security patches for regex DoS, path traversal fixes |
| `passport` | 0.3.2 | 0.7.0 | Session handling fixes |
| `jsonwebtoken` | 8.5.1 | 9.0.2 | Algorithm confusion attack fixes |
| `bcrypt` | 3.0.8 | `bcryptjs` 2.4.3 | Pure-JS implementation; no native binding compilation issues in Docker; equal security |
| `uuid` | 3.1.0 | 10.0.0 | v4 UUIDs now use `crypto.randomUUID()` — truly secure random |
| `stripe` | 8.114.0 | 16.x | API v2024; new Payment Intents, updated webhook signatures |
| `fcm-node` | 1.5.2 | `firebase-admin` 12 | `fcm-node` abandoned; Firebase Admin SDK is the official SDK |
| `request` | 2.88.0 | (removed) | `request` is deprecated; replaced with `axios` where needed |
| `request-promise` | 4.2.4 | (removed) | Same reason |
| `bluebird` | 3.7.1 | (removed) | Node.js native Promises are now production-ready |
| `async` | 3.1.0 | (removed) | `async/await` handles all use cases natively |
| `morgan` | 1.7.0 | 1.10.0 | Bug fixes |
| `nodemailer` | 6.3.1 | 6.9.14 | TLS improvements, DKIM fixes |
| `multer` | 1.4.2 | 1.4.5-lts.1 | Security patches for path traversal |
| `moment` | 2.24.0 | 2.30.1 | Latest stable (still used for date formatting compatibility) |
| `dotenv` | 8.1.0 | 16.4.5 | Better `.env.vault` support, `override` option |
| `html-pdf` | 2.2.0 | (removed) | Uses PhantomJS which is abandoned; use `puppeteer` if PDF needed |
| `in-app-purchase` | 1.11.4 | (removed) | Was unused in the codebase |
| `multiparty` | 4.1.3 | (removed) | Replaced by multer which handles all file upload cases |
| `paypal-rest-sdk` | 1.8.1 | (removed) | Deprecated SDK; PayPal now uses `@paypal/checkout-server-sdk` |
| `rand-token` | 0.4.0 | 1.0.1 | Uses `crypto` module internally; secure |
| `aws-sdk` | 2.82.0 | (removed) | Was unused; add `@aws-sdk/client-s3` when S3 needed |
| `node-cron` | 2.0.3 | 3.0.3 | Timezone fixes, TypeScript support |

**New packages added:**
- `zod` — runtime validation with TypeScript inference
- `helmet` — security headers
- `express-rate-limit` — rate limiting
- `express-mongo-sanitize` — MongoDB operator injection prevention
- `compression` — gzip response compression
- `winston` + `winston-daily-rotate-file` — structured production logging
- `swagger-jsdoc` + `swagger-ui-express` — API documentation

---

## 3. Architecture Changes

### 3.1 Callback Hell → async/await

**Before:**
```javascript
Auth.findOne({email: email}, function(err, authInfo) {
  if(err) { return fn(null, {status: false, message: 'Something went wrong!'}); }
  bcrypt.compare(formdata.password, authInfo.password, function(err, res) {
    async.parallel([getProfileDetail, getPlanInformation], (err, results) => {
      // 6 levels deep, no stack traces on error
    });
  });
});
```

**After:**
```typescript
const auth = await authRepository.findByEmail(dto.email);
if (!auth) throw AppError.unauthorized('Email address not registered with us');
const passwordMatch = await bcrypt.compare(dto.password, auth.password);
if (!passwordMatch) throw AppError.unauthorized('Invalid password');
const [profile, activeSubs] = await Promise.all([...]);
```

**Why:** Callbacks make error propagation unreliable. A throw inside a callback is silently swallowed. With async/await, errors propagate correctly to the global error handler. Code is also 3-4× shorter.

### 3.2 Monolithic Functions → Repository Pattern

**Before:** Services directly called `Auth.findOne()`, `Profile.create()`, etc. — every service was coupled to Mongoose internals.

**After:** `AuthRepository`, `ProfileRepository` etc. wrap Mongoose calls. Services call repositories. Benefits:
- Can swap Mongoose for another ODM without touching service code
- Repositories are mockable in tests — no need to seed a real database for unit tests
- Pagination logic is in one place (`BaseRepository.paginate()`)

### 3.3 Inconsistent Error Responses → AppError + Global Handler

**Before:** Each function returned `{status: false, message: '...'}` — some used `res.send()`, some `fn(null, err)`. HTTP status codes were always 200, even for errors. The frontend could not distinguish auth errors from validation errors.

**After:** `AppError` class with semantic factory methods (`AppError.notFound()`, `AppError.unauthorized()`, etc.). The global error handler in [error.middleware.ts](src/middlewares/error.middleware.ts) catches everything and returns proper HTTP status codes. Mongoose duplicate key errors and JWT errors are also handled centrally.

**Security improvement:** Error responses in production never leak stack traces.

### 3.4 No Validation → Zod Schemas

**Before:** Validation was ad-hoc: `if(!formdata.email || formdata.email == "")`. Many fields were accepted without any type-checking.

**After:** Every request body is validated by a Zod schema before the handler runs. Invalid requests are rejected with 422 and a structured `errors` object matching the field names.

### 3.5 console.log → Winston Structured Logging

**Before:** 80+ `console.log(JSON.stringify(...))` statements. No log rotation. No log levels. No structure for log aggregation.

**After:** Winston logger with:
- Daily rotation (30-day retention, gzip)
- Separate error log file
- Structured JSON in production
- Coloured output in development
- Audit log per request (method, URL, status, duration, user ID)

### 3.6 OTP Generation → Cryptographically Secure

**Before:**
```javascript
function generateOtp() {
    var charset = "012345678998765432101023654789012456987036547895056";
    // Math.random() — NOT cryptographically secure
    retVal += charset.charAt(Math.floor(Math.random() * n));
}
```

**After:**
```typescript
import crypto from 'crypto';
crypto.randomInt(0, digits.length) // CSPRNG — cryptographically secure
```

**Security improvement:** `Math.random()` is predictable and must never be used for security tokens. `crypto.randomInt()` uses the OS CSPRNG.

---

## 4. Security Improvements

| Issue | Old Behaviour | New Behaviour |
|-------|---------------|---------------|
| OTP generation | `Math.random()` — predictable | `crypto.randomInt()` — CSPRNG |
| Token generation | `rand-token` with weak entropy | `crypto.randomBytes(48).toString('hex')` |
| Password hashing | bcrypt cost 10 | bcryptjs cost 12 (4× slower to brute-force) |
| JWT secret validation | None — crashes if missing | Zod validates `ACCESS_TOKEN_SECRET` min 32 chars at startup |
| Body size limit | 150 MB — DoS risk | 10 MB — reasonable for file descriptions |
| File uploads | Any MIME type accepted | Whitelist of image/pdf/document types only |
| File naming | Original filename used | UUID + extension — prevents path traversal |
| NoSQL injection | No sanitization | `express-mongo-sanitize` strips `$` and `.` from inputs |
| Security headers | None | Helmet sets 14 headers (CSP, HSTS, X-Frame-Options, etc.) |
| Rate limiting | None | 100 req/15 min global; 10 req/15 min on auth endpoints |
| Error leakage | Stack traces in all environments | Stack traces only in development |
| Docker | Ran as root | Runs as non-root nodejs user (UID 1001) |

---

## 5. Performance Improvements

| Area | Before | After |
|------|--------|-------|
| DB queries | Sequential `async.parallel` with callbacks | `Promise.all()` for truly parallel async |
| DB indexes | Basic indexes on email/authId | Compound indexes: `{authId, status}`, `{organizationAuthId}`, text index on `title` |
| Response compression | None | gzip via `compression` middleware |
| Connection pooling | Mongoose default (5) | maxPoolSize: 10, configurable |
| Profile lookups | Multiple round-trips per request | Batched via `findManyByAuthIds()` (single query with `$in`) |
| Subscription checks | Callback chain per request | Middleware caches plan data on `req` object |

---

## 6. API Changes

### Base URL Change
- **Before:** Routes at `/` with optional version prefix `/v0.0/`
- **After:** All routes at `/api/v1/` — proper versioning from the start

### Response Format (Standardised)
- **Before:** `{status: true, data: {}, message: "..."}` — inconsistent field presence
- **After:** Always `{status: boolean, message: string, data?: T, errors?: Record<string, string[]>, meta?: PaginationMeta}`

### Pagination
- **Before:** All list endpoints returned full arrays — no pagination
- **After:** All list endpoints accept `?page=1&limit=20` and return `meta: {page, limit, total, totalPages, hasNextPage, hasPrevPage}`

### HTTP Status Codes
- **Before:** Always `200 OK` even on errors
- **After:** Proper semantics: `201 Created`, `400 Bad Request`, `401 Unauthorised`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `422 Unprocessable Entity`, `429 Too Many Requests`, `500 Internal Server Error`

### New Endpoints
- `GET /ping` — health check (was `GET /ping` on root, now part of app)
- `PUT /notification/mark-read` — bulk mark notifications read
- `GET /api-docs` — Swagger UI (development only)

---

## 7. Removed Features / Dependencies

| Item | Reason |
|------|--------|
| `html-pdf` (PhantomJS) | PhantomJS abandoned since 2018; use Puppeteer if PDF export is needed |
| `in-app-purchase` | Was imported but never called in any service |
| `paypal-rest-sdk` | Deprecated; PayPal's current SDK is `@paypal/checkout-server-sdk` |
| `aws-sdk` v2 | Imported but unused; AWS SDK v3 is modular — add `@aws-sdk/client-s3` when needed |
| `bin/www` | Replaced by `src/server.ts` with proper TypeScript and graceful shutdown |
| `forever` | Replaced by PM2 (cluster mode, monitoring, log management) |
| Direct `console.log` | All replaced by structured Winston logger |

---

## 8. Database Notes

### Mongoose v4 → v8 Breaking Changes
- `.find()` no longer accepts a callback — must use `.then()` or `await`
- `Model.update()` is removed — use `updateOne()` or `updateMany()`
- `Model.count()` is removed — use `countDocuments()`
- `new mongoose.Types.ObjectId()` replaces deprecated `mongoose.Types.ObjectId()`
- Connection options `useNewUrlParser`, `useUnifiedTopology` are removed (now defaults)

### Index Additions (run once after deployment)
The new models add these indexes which don't exist in the legacy collection:
```
register_case: { authId: 1, status: 1 }
register_case: text index on { title, prefixCaseId }
subscription: { authId: 1, endDate: 1 }
notification: { authId: 1, isRead: 1 }
```
Run `npm run migrate` to apply structural migrations.

---

## 9. Deployment Checklist

Before going live:

- [ ] Set `NODE_ENV=production`
- [ ] Generate strong secrets: `openssl rand -base64 64` for ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET
- [ ] Configure MongoDB Atlas IP allowlist
- [ ] Set `STRIPE_SECRET_KEY` to live key (not `sk_test_`)
- [ ] Configure Firebase credentials for production project
- [ ] Point `API_URL` and `WEB_URL` to production domains
- [ ] Run `npm run seed` once for admin account and default data
- [ ] Run `npm run migrate` to backfill any data gaps
- [ ] Enable MongoDB Atlas backup
- [ ] Configure log shipping to your APM (Datadog, New Relic, etc.)
- [ ] Set up uptime monitoring on `/ping`
