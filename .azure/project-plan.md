# Project Plan

**Status**: Awaiting Integration
**Created**: 2026-12-05
**Mode**: NEW

---

## 1. Project Overview

**Goal**: Build FestConnect, a polished Bengaluru event discovery experience with search and filters, event detail views, event submission, image uploads, and authenticated user features. The project is designed so that every module is independently testable.

**App Type**: SPA + API

**API Login**: Yes

**Mode**: NEW

**Deployment Plan**: No deployment plan found

---

## 2. Backend - Express

| Component | Technology |
|-----------|-----------|
| **Language** | JavaScript |
| **Runtime** | Node |
| **Framework** | Express |
| **Package Manager** | npm |
| **Test Runner** | jest |
| **Mocking Library** | jest.mock |
| **Test Command** | npm test |
| **Orchestration** | docker-compose |

The API provides event discovery and filtering, event detail retrieval, event submission, authentication, and image upload. Data is persisted in MongoDB through Mongoose. Zod validates API requests. JWT and bcrypt provide application authentication. Multer receives uploads and Cloudinary provides image delivery and transformation.

---

## 3. Frontend - Web App

| Component | Technology |
|-----------|-----------|
| **Language** | TypeScript |
| **Framework** | React + Vite |
| **Styling** | Tailwind CSS |
| **Routing** | React Router |
| **HTTP** | Axios |
| **Icons** | Lucide React |
| **Forms** | React Hook Form + Zod |
| **Package Manager** | npm |
| **Test Runner** | vitest |
| **Mocking Library** | vi.mock |
| **Test Command** | npm test |

---

## 4. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| MongoDB | Primary event, user, and submission data store | MONGODB_URI | mongodb://localhost:27017/festconnect | Essential |
| Cloudinary | Image upload, transformation, optimization, and delivery | CLOUDINARY_URL | Local/mock image configuration | Enhancement |

---

## 5. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|-----------|-----------|---------|
| Node.js | backend, frontend | ❓ | Unknown |
| npm | backend, frontend | ❓ | Unknown |
| Git | * | ✅ | 2.53.0.windows.2 |

### Debug

| Tool | Service(s) | Installed | Version |
|------|-----------|-----------|---------|
| Docker | MongoDB and Blob Storage dependencies | ❓ | Unknown engine readiness |
| Docker Compose | MongoDB and Blob Storage dependencies | ✅ | v5.1.3 |
| Edge | frontend | ✅ | Installed |
| `ms-azuretools.vscode-azurefunctions` | backend | ❓ | No matching extension folder detected |
| `ms-python.python` | — | ❓ | Not applicable; no Python service |
| `ms-python.debugpy` | — | ❓ | Not applicable; no Python service |

Confirm Node.js and npm through the configured user shell before scaffolding. Docker Desktop may be installed, but the Docker engine was not reachable during this scan. The listed Azure Functions extension is included only as a best-effort VS Code integration prerequisite; the confirmed backend framework is Express.

---

## 6. Design System & UI

**Component Library**: Tailwind CSS utility classes with Lucide React icons
**Style Direction**: Original warm, energetic Bengaluru event discovery design (no screenshot was attached), with a clean editorial hierarchy, rounded 12px cards, subtle elevation, and concise filter controls.
**Typography**: Modern sans-serif with a bold editorial display treatment for the hero

The homepage is implemented first: header and hero, search, date/category filters, event cards, and functional search/filter behavior. Event details and event submission follow once the discovery experience is complete.

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#C2410C` | Primary search actions, active categories, key links |
| `accent`  | `#F59E0B` | Event highlights, date badges, featured accents |
| `surface` | `#FFF9F3` | Warm page and content background |
| `text`    | `#1F2937` | Event titles and primary body text |
| `muted`   | `#6B7280` | Dates, locations, captions, metadata |
| `border`  | `#E7DDD2` | Dividers, card borders, input outlines |

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Discover | `/` | Search Bengaluru events and filter by date and category | `header + nav + hero + main + card-list + footer` |
| Event Detail | `/events/:id` | Show one event, venue, schedule, pricing, and booking context | `header + nav + split(main|sidebar) + action-bar + footer` |
| Submit Event | `/submit` | Capture event details, location, date, category, and media | `header + nav + main + form + actions + footer` |
| Sign In | `/login` | Authenticate a returning organizer or attendee | `header + main + form + footer` |

### Sample Content

Discover - event cards:
| Event | Date | Area | Category |
|-------|------|------|----------|
| Bengaluru Comic Con | 2026-12-12 | Palace Grounds | Pop Culture |
| Indie Flea at The Courtyard | 2026-12-18 | Shanti Nagar | Markets |
| Rooftop Jazz Sessions | 2026-12-20 | Indiranagar | Music |
| Garden Yoga Sunrise | 2026-12-27 | Cubbon Park | Wellness |

Event Detail - Bengaluru Comic Con:
| Field | Value |
|-------|-------|
| Venue | Jayamahal Palace Grounds |
| Time | 10:00 AM - 8:00 PM |
| Category | Pop Culture |
| Price | From INR 899 |

Submit Event - field:
Event name: Bengaluru Design Meetup · Date: 2027-01-09 · Area: Koramangala · Category: Technology · Organizer: Ananya Rao

Sign In - field:
Email: ananya@festconnect.in · Password: Secure demo password

---

## 7. Project Structure

```
Aggregator/
├── package.json
├── .env.example
├── docker-compose.yml
├── client/
│   ├── package.json
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   └── tests/
└── server/
    ├── package.json
    ├── src/
    │   ├── config/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── controllers/
    │   └── services/
    └── tests/
```

---

## 8. Route Definitions

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|-------------|--------------|-------------|
| 1 | GET | `/api/health` | Health check | — | `{ status, services }` | 200, 503 |
| 2 | POST | `/api/auth/register` | Register an attendee or organizer | `{ name, email, password }` | `{ user, token }` | 201, 400, 409 |
| 3 | POST | `/api/auth/login` | Authenticate a user | `{ email, password }` | `{ user, token }` | 200, 400, 401 |
| 4 | GET | `/api/events` | Discover events with search and filters | — | `{ events, total }` | 200, 503 |
| 5 | GET | `/api/events/:id` | Get event details | — | `{ event }` | 200, 404 |
| 6 | POST | `/api/events` | Submit an event | `{ title, description, date, category, area, venue, price, imageUrl }` | `{ event }` | 201, 400, 401, 503 |
| 7 | POST | `/api/uploads/image` | Upload event media | `multipart/form-data image` | `{ imageUrl, publicId }` | 200, 400, 401, 413, 503 |

---

## 9. Next Steps

1. Obtain user approval, then run **azure-project-scaffold** to execute this plan
2. Run **azure-project-integrate** to wire the frontend to live data, smoke-test the backend, and create the migrations
3. Run **azure-debug-plan** -> **azure-debug-generate** for Docker emulators and VS Code debugging
4. Run the **azure-deploy** agent when ready
