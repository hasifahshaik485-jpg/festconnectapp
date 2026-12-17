# FestConnect Integration Handoff

## Backend
- Folder: `server/`
- Install/run: `npm --prefix server install`; `npm --prefix server start` (development: `npm --prefix server run dev`)
- Port: `4000`
- Build: JavaScript / Node; no compile step
- Health: `GET /api/health`

## Frontend
- Folder: `client/`
- Build/dev: `npm --prefix client run build`; `npm --prefix client run dev` (Vite port `5173`, proxies `/api` and `/uploads` to `4000`)
- API seam: `client/src/api/index.ts` — swap `mockClient` to `liveClient`
- Remove mock-only files after wiring: `client/src/api/mockClient.ts`, `client/src/mocks/data.ts`, `client/src/api/previewState.ts`, `client/src/components/PreviewStateControl.tsx`; retain `client/src/api/types.ts` unless replaced by shared contracts
- Mock state wiring: `client/src/components/StateViews.tsx`
- Routes: `/`, `/events/:id`, `/submit`, `/login`, `/register`

## API route inventory
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (current-user endpoint)
- `GET /api/events` (supports `search`, `date`, `category`)
- `GET /api/events/:id`
- `POST /api/events` (bearer-authenticated)
- `POST /api/uploads/image` (bearer-authenticated, multipart field `image`)
- OpenAPI: `GET /api/openapi.json`

## Authentication
- JWT signing configuration: `JWT_SECRET` (32+ characters in production), `JWT_ISSUER`, `JWT_AUDIENCE`
- Auth middleware protects event submission and image upload; discovery/detail remain public.
- Frontend bearer token is held in memory by `client/src/api/authToken.ts`.

## Database and services
- Database: MongoDB via Mongoose; `MONGODB_URI` (default `mongodb://localhost:27017/festconnect`)
- Migration tool/directory: `migrate-mongo`, `server/migrations/`
- **Create no seed data.**
- Shared types: no shared package yet; frontend API contracts are in `client/src/api/types.ts`; backend request validation uses Zod in `server/src/schemas/`
- Essential: MongoDB. Enhancement: Cloudinary (`CLOUDINARY_URL`); local upload fallback writes under `server/uploads/`.

## Integration progress

- Frontend API seam now selects `liveClient`; the preview-state control and mock-only client/data files have been removed.
- MongoDB schema migration and migrate-mongo configuration were added under `server/migrations/`; they create validators and indexes for the existing `users` and `events` collections only (no data).
- Migration apply, backend smoke tests, frontend build, and concurrent end-to-end verification remain unverified: this environment has no `node`/`npm` executable, and the Docker engine is not running, so the configured MongoDB service cannot start here.
