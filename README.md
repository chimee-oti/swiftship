# SwiftShip: package tracking site

A Next.js 15 app with a public tracking page and an admin panel for creating and updating packages.

**Stack:** Next.js (App Router) · TypeScript · Tailwind · Drizzle ORM · PostgreSQL · JWT session cookies

## Edit your business details first

Phone, WhatsApp, email, address, opening hours, services and the cities on the route map all live in
**`src/lib/site.ts`**. Change them there and every page updates. Also rewrite the story on the About page
(`src/app/(site)/about/page.tsx`) and have the Privacy page checked before launch.

## What's in it

| Page | What it does |
|---|---|
| `/` | Home page: shipping-label tracker, services, how it works, coverage |
| `/services` | Each service in detail, plus items you can't send |
| `/pricing` | How pricing works and a quote request form |
| `/about`, `/faq`, `/contact`, `/privacy` | Company pages and contact form |
| `/admin/inquiries` | Inbox for quote requests and contact messages |
| `/track/SS-XXXXXXXXXX` | Public status, progress bar and timeline |
| `/admin/login` | Admin sign in |
| `/admin` | Package list with search, status filter, counts and pagination |
| `/admin/packages/new` | Create a package (generates a tracking number) |
| `/admin/packages/:id` | Full details, status updates, copy tracking link, delete |

| API | Auth |
|---|---|
| `GET /api/track/:code` | Public (rate-limited, sensitive fields stripped) |
| `POST /api/inquiries` | Public (rate-limited 5 per 10 min, honeypot spam trap) |
| `PATCH /api/admin/inquiries/:id` | Admin |
| `POST /api/admin/login` · `POST /api/admin/logout` | n/a |
| `GET/POST /api/admin/packages` | Admin |
| `GET/PATCH/DELETE /api/admin/packages/:id` | Admin |

## Run it locally

```bash
npm install
cp .env.example .env          # fill in DATABASE_URL, DIRECT_URL, AUTH_SECRET
npm run db:push               # creates the tables
npm run create-admin -- you@example.com "a-strong-password" "Your Name"
npm run dev                   # http://localhost:3000
```

Generate `AUTH_SECRET` with `openssl rand -base64 48`.

## Scripts

- `npm run dev` / `build` / `start`
- `npm run db:push`: syncs the schema to the DB (quick, good for early dev)
- `npm run db:generate` + `npm run db:migrate`: versioned SQL migrations (use these once you're live)
- `npm run db:studio`: browse the DB in a GUI
- `npm run create-admin -- <email> <password> [name]`: creates an admin, or resets their password

## Security notes

- Passwords are hashed with bcrypt (cost 12), and logins are compared against a dummy hash when the email doesn't exist so timing doesn't leak valid emails
- The session is an HS256 JWT in an `httpOnly`, `SameSite=Strict`, `Secure` (in prod) cookie with an 8h expiry
- Auth is checked in middleware **and** again in every admin route/page
- Every state-changing admin request needs an `Origin` that matches the host (CSRF guard)
- Tracking numbers are 10 random chars from a 31-char alphabet (about 49 bits), so they can't be enumerated
- The public tracking page hides phone numbers, the address and the sender, and masks the receiver's surname
- Login is rate-limited (10/15min per IP, 5/15min per email) and tracking lookups are limited to 60/min per IP
- Input is validated with zod, and all queries are parameterized through Drizzle. LIKE wildcards are escaped in search
- Security headers are set: HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy

**Known limitation:** the rate limiter is in-memory, so it's per-instance on serverless. For stronger limits on Vercel, swap `src/lib/rate-limit.ts` for Upstash Redis.

## Project layout

```
src/
  app/
    page.tsx                    home
    track/[code]/page.tsx       public tracking
    admin/login/page.tsx
    admin/(panel)/...           protected admin pages (shared layout)
    api/...                     route handlers
  components/                   TrackForm, Timeline, StatusBadge, admin forms
  db/schema.ts                  tables: packages, package_events, admins
  db/index.ts                   Drizzle client
  lib/                          auth, session, validation, rate-limit, queries
  middleware.ts                 guards /admin and /api/admin
scripts/create-admin.ts
```
