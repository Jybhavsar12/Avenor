# Avenor

Avenor is a premium local services booking frontend built with React and Vite. It is designed to present home services in a polished, easy-to-understand flow for customers in Brampton and the Greater Toronto Area.

The current implementation focuses on a high-quality product experience: premium UI, guided booking, provider availability handling, toast feedback, and a dashboard for booking management.

## Project Scope

This repository currently contains a frontend application with mock provider and booking data managed in Redux.

Implemented today:

- premium landing page and service discovery flow
- provider detail pages with structured service selection
- booking confirmation flow with availability rules
- success and warning toast notifications
- booking dashboard with upcoming and completed activity
- responsive layouts and subtle motion effects

Not implemented yet:

- real authentication
- backend database or API persistence
- production calendar synchronization

## Core User Flow

1. Browse available services on the homepage or services page.
2. Open a provider profile and review available service options.
3. Select a date and time based on provider availability.
4. Confirm the booking.
5. View the result in the dashboard and receive immediate toast feedback.

## Features

### Booking Experience

- service filtering by search term and category
- provider cards with pricing, location, ratings, and service previews
- booking form with address and optional notes
- disabled unavailable time slots based on provider schedule and confirmed bookings

### Dashboard Experience

- premium dashboard hero and metric cards
- upcoming and completed booking summaries
- provider availability preview for future bookings

### UI and Interaction Design

- premium dark visual system
- glow-framed feature surfaces
- responsive layouts across pages
- subtle entry and hover animations
- non-blocking toast notifications for feedback

## Tech Stack

- React 19
- Vite 8
- React Router 7
- Redux Toolkit
- React Redux
- Lucide React icons
- Tailwind CSS v4 foundation with custom global styling in `src/index.css`

## Application Routes

- `/` — homepage
- `/services` — service discovery and provider listing
- `/providers/:providerId` — provider detail page
- `/booking/:providerId/:serviceId` — booking flow
- `/dashboard` — booking dashboard

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Environment Variables

The current version of Avenor does **not require any environment variables** to run locally because it uses frontend-managed mock data.

This repository still includes `.env` and `.env.example` files so the project is ready for future backend and authentication integration.

Current environment setup:

- `.env` — local developer configuration file
- `.env.example` — committed template for teammates and deployment setup

Planned variables for future backend/auth work:

- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase public anonymous key

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

The app will typically be available at `http://localhost:5173`.

## Available Scripts

- `npm run dev` — start the local development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Project Structure

```text
src/
  components/     Shared layout and UI components
  data/           Mock provider and platform data
  pages/          Route-level pages
  store/          Redux store and slices
  utils/          Formatters and availability helpers
  index.css       Global styling system
```

## State Management

Redux is used for the current app state.

Main state areas:

- `services` — provider catalog, categories, and filtering state
- `bookings` — selected booking flow data and confirmed bookings
- `ui` — toast notifications and other interface-level feedback

## Availability Logic

Provider availability is currently modeled in mock data and enforced in the booking flow.

The app checks:

- allowed weekdays for a provider
- blocked dates
- blocked time slots
- existing confirmed bookings for the same provider and date

This gives the frontend a realistic booking experience even before backend integration.

## Current Limitations

- data is not persisted beyond the frontend state
- authentication is not connected to a real identity provider
- there is no server-side validation yet
- no automated test suite is configured in `package.json` at this time
- Supabase environment variables are documented but not used until backend integration is added

## Recommended Next Steps

For production readiness, the next logical enhancements are:

1. add real authentication
2. connect bookings and providers to a backend
3. persist availability and booking history
4. add unit and integration tests for booking logic and notifications

## Build Status

The current frontend has been validated with:

- TypeScript check: `npx tsc --noEmit`
- linting: `npm run lint`
- production build: `npm run build`

## License

This project is currently private and intended for internal or portfolio use unless a separate license is provided.
