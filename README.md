# FestConnect

A Bengaluru event discovery SPA and Express API.

## Run locally

1. Copy `.env.example` to `.env` and set a private `JWT_SECRET`.
2. Start MongoDB with `docker compose up -d mongo`.
3. Install dependencies: `npm install`, `npm --prefix server install`, and `npm --prefix client install`.
4. Apply the MongoDB schema and indexes: `npm --prefix server run migrate`.
5. Start both apps: `npm run dev`.

The React app is at `http://localhost:5173`; the API listens on `http://localhost:4000`. Discovery, event details, authentication, and event submission use the Express API. Register or sign in before submitting an event. API routes are documented at `/api/openapi.json`.

Cloudinary is optional for local development. Without `CLOUDINARY_URL`, image uploads are stored locally under `server/uploads`; configured Cloudinary uploads use the same API.

## Validation

- `npm run build` builds the Vite/TypeScript client.
- `npm run test:server` runs the Express health checks.
- `npm run test:client` runs the Vitest suite.
