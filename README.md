# Meeting Room Booking

Full-stack web application for managing office meeting rooms, scheduling time slots without overlaps, and coordinating meeting participants with role-based access control.

## Features

- **Authentication:** User registration and login with JWT authorization.
- **Role-Based Access (`ADMIN` / `USER`):**
  - Room creators automatically become `ADMIN` and can edit/delete rooms, invite or remove members, assign roles, and manage bookings.
  - Regular `USER` members can browse accessible rooms, view schedules, and join or leave meetings.
- **Conflict-Free Scheduling:** Server-side time-slot overlap validation (`409 Conflict`) paired with client-side form validation.
- **Filtering & Search:** Filter rooms by name, description, or user role, and filter room schedules by date.

## Tech Stack

- **Backend (`server/`):** NestJS, TypeORM, PostgreSQL, Passport (JWT), `class-validator`
- **Frontend (`client/`):** Next.js (App Router), TypeScript, Material UI (MUI), TanStack Query, Zustand, React Hook Form, Zod, Axios

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL database (local instance or cloud provider such as Neon)

### 1. Backend (`server`)

```bash
cd server
cp .env.example .env
npm install
npm run start:dev
