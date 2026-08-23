# DiagnoEase API

The TypeScript/Express backend for DiagnoEase. It provides JWT-protected user,
test, booking, reporting, banner, payment, and admin-statistics endpoints backed
by MongoDB and Stripe.

## Requirements

- Node.js 20 or newer
- A MongoDB database
- A Stripe secret key

## Local setup

```bash
git clone https://github.com/GearHead87/DiagnoEase-server-side.git
cd DiagnoEase-server-side
cp .env.example .env
npm install
npm run dev
```

Configure the values in `.env` before starting the server. `MONGODB_URI` can be
used in place of `DB_USER` and `DB_PASS`. Additional browser origins can be added
with a comma-separated `CORS_ORIGINS` value.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the API in TypeScript watch mode |
| `npm run typecheck` | Run strict TypeScript checks without emitting files |
| `npm run build` | Compile the API into `dist/` |
| `npm start` | Run the compiled local server |
| `npm test` | Run API smoke tests |

## Architecture

```text
api/                 Vercel serverless entry point
src/
  config/            Environment, MongoDB, and Stripe configuration
  controllers/       HTTP request handlers grouped by feature
  middleware/        Authentication, authorization, validation, and errors
  routes/            Feature route definitions and route composition
  types/             Domain and Express type declarations
  utils/             Shared errors, async handling, and ObjectId parsing
  app.ts              Express application composition
  server.ts           Local server startup and graceful shutdown
tests/                API smoke tests
```

Controllers contain request orchestration, routes define endpoint policy, and
the middleware layer handles cross-cutting concerns. MongoDB and Stripe clients
are lazy singletons so the same app works in both a long-running Node process and
Vercel serverless functions.

## API endpoints

All protected endpoints expect `Authorization: Bearer <token>`. Admin endpoints
also verify the authenticated user's role in MongoDB.

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | `/` | Public |
| GET | `/health` | Public |
| POST | `/jwt` | Public |
| POST | `/logout` | Public |
| GET | `/districts` | Public |
| GET | `/upazilas` | Public |
| POST | `/create-payment-intent` | Authenticated |
| POST | `/user` | Public |
| GET | `/users` | Admin |
| GET | `/user/:email` | Authenticated |
| PATCH | `/user/:id` | Authenticated |
| POST | `/test` | Admin |
| GET | `/tests` | Admin |
| GET | `/available-tests` | Public |
| GET | `/test/:id` | Authenticated |
| PATCH | `/test/:id` | Admin |
| DELETE | `/test/:id` | Admin |
| POST | `/booking` | Authenticated |
| DELETE | `/booking/:id` | Authenticated |
| GET | `/appointments/:testId` | Admin |
| GET | `/upcomming-appointments/:email` | Authenticated |
| GET | `/upcoming-appointments/:email` | Authenticated |
| GET | `/test-results/:email` | Authenticated |
| GET | `/user-appointments/:email` | Admin |
| GET | `/featured-tests` | Public |
| PATCH | `/report-submit/:email/:id` | Admin |
| POST | `/banner` | Admin |
| GET | `/banner` | Public |
| DELETE | `/banner/:id` | Admin |
| PUT | `/banner/:id/activate` | Admin |
| GET | `/active-banner` | Public |
| GET | `/admin-stat` | Admin |
| GET | `/recommendations` | Public |

The original misspelled `/upcomming-appointments/:email` endpoint is retained
for client compatibility; new integrations can use the corrected alias.

## Deployment

`api/index.ts` exports the Express app for Vercel. Add the same environment
variables from `.env.example` to the deployment environment, then deploy using
the included `vercel.json` configuration.
