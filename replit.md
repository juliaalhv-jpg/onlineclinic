# Replit.md

## Overview

**Онлайн КЛИНИКА** (Online Clinic) is a web platform for functional/integrative medicine (nutritional therapy). It enables specialists (nutritional therapists) to manage clients, track lab results, build treatment protocols with supplements (BADs), assign educational materials, monitor compliance, and communicate with patients. Clients get their own dashboard with treatment plans, food diaries, lessons, and progress tracking.

The application is a full-stack TypeScript project with a React frontend and Express backend, using PostgreSQL via Drizzle ORM. The interface is in **Russian**.

### Key Domain Concepts
- **Clients/Patients**: People receiving nutritional therapy
- **Protocols**: Treatment plans with supplement recommendations, phases, and timelines
- **Lab Results/Biomarkers**: Blood tests and analysis tracking with optimal ranges
- **Knowledge Base**: Educational lessons (video, audio, files) assigned to clients
- **Food Diary**: Client food tracking reviewed by specialists
- **Supplements (БАД)**: Reference catalog of supplements with ingredients, functions, and conditions
- **CRM**: Client relationship pipeline tracking
- **Appointments/Calendar**: Scheduling consultations

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: TanStack React Query for server state, local React state for UI
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS v4 with CSS variables for theming (medical blue-green palette)
- **Build Tool**: Vite
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

**Frontend Structure:**
- `client/src/pages/` — Page components organized by feature (dashboard, patients, protocols, labs, diary, calendar, reports, references, knowledge, CRM, auth, settings)
- `client/src/components/` — Reusable components including `ui/` (shadcn), `layout/` (MainLayout with sidebar), and domain-specific components
- `client/src/lib/` — Utilities, mock data, query client configuration
- `client/src/hooks/` — Custom React hooks

**Layout**: Specialist-facing pages use `MainLayout` with a fixed left sidebar navigation. Client-facing pages have a separate dashboard layout.

### Backend
- **Runtime**: Node.js with Express
- **Language**: TypeScript (using tsx for development)
- **API Pattern**: RESTful JSON API under `/api/` prefix
- **File Uploads**: Multer with disk storage in `uploads/` directory
- **Development**: Vite dev server proxied through Express with HMR
- **Production**: Client built to `dist/public/`, server bundled with esbuild to `dist/index.cjs`

**Backend Structure:**
- `server/index.ts` — Express app setup, middleware, server startup with database seeding
- `server/routes.ts` — All API route definitions (auth, users, clients, protocols, appointments, labs, diary, lessons, notes)
- `server/storage.ts` — Data access layer with `IStorage` interface and Drizzle implementation
- `server/seed.ts` — Database seeding with sample data (specialist user, sample clients, protocols, etc.)
- `server/db.ts` — PostgreSQL connection pool and Drizzle instance
- `server/vite.ts` — Vite dev server integration
- `server/static.ts` — Production static file serving

### Database
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with `drizzle-zod` for schema validation
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit with `drizzle-kit push` command (no migration files, direct push)

**Core Tables:**
- `users` — Authentication (specialists, patients, admins) with role-based access
- `clients` — Patient profiles with demographics, status, compliance (auto-computed), diagnoses, CRM stage, `userId` FK to link to user account
- `protocols` — Treatment protocols with phases, supplements, status lifecycle (draft → active → completed)
- `protocol_templates` — Reusable protocol templates (name, category, items JSONB) saved by specialists
- `diary_entries` — Food diary entries (breakfast, lunch, dinner, drinks, snacks, comments, symptoms array)
- `appointments` — Scheduled consultations
- `lab_results` — Lab test results with file URL and biomarkerValues JSONB for trend tracking
- `lessons` — Knowledge base educational content
- `client_notes` — Specialist notes on clients
- `signed_documents` — Legal document signing records (userId, docType, signedAt, ipAddress) — unique per user+docType
- `app_settings` — Key-value store for clinic settings (SMS.ru API ID, sender name, etc.)

**Schema Design Decisions:**
- UUIDs for all primary keys (`gen_random_uuid()`)
- Text arrays for multi-value fields (diagnoses, accessible lessons)
- JSONB for flexible structured data (protocol items, lab values)
- Insert schemas auto-generated via `drizzle-zod`

### Authentication
- Simple username/password authentication (no hashing yet — passwords stored in plain text)
- No session management or JWT tokens currently implemented
- Login endpoint at `POST /api/auth/login`
- Two default users seeded: specialist (`specialist`/`password`) and client (`client`/`password`)

### Build System
- `npm run dev` — Development mode with Vite HMR + Express
- `npm run build` — Production build (Vite for client, esbuild for server)
- `npm run start` — Production server
- `npm run db:push` — Push schema changes to database

## External Dependencies

### Database
- **PostgreSQL** — Primary data store, connected via `DATABASE_URL` environment variable
- **pg** (node-postgres) — PostgreSQL client driver
- **drizzle-orm** + **drizzle-kit** — ORM and migration tooling

### Frontend Libraries
- **@tanstack/react-query** — Server state management and caching
- **Radix UI** — Full suite of accessible UI primitives (dialog, dropdown, tabs, etc.)
- **shadcn/ui** — Pre-built component library on top of Radix
- **react-day-picker** — Calendar/date picker component
- **recharts** — Charting library for data visualization
- **embla-carousel-react** — Carousel component
- **wouter** — Lightweight React router
- **date-fns** — Date utility library
- **react-hook-form** + **@hookform/resolvers** — Form handling with Zod validation
- **cmdk** — Command palette component
- **vaul** — Drawer component
- **lucide-react** — Icon library

### Backend Libraries
- **multer** — File upload handling
- **connect-pg-simple** — PostgreSQL session store (available but not actively used)
- **nanoid** — Unique ID generation

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal** — Runtime error overlay
- **@replit/vite-plugin-cartographer** — Dev tooling (dev only)
- **@replit/vite-plugin-dev-banner** — Dev banner (dev only)

### Environment Variables Required
- `DATABASE_URL` — PostgreSQL connection string (required)