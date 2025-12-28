# Employee Obligations Web App

A Next.js web application for managing employee trading compliance with automated restrictions, approval workflows, and integration with ETrade and Robinhood trading platforms.

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), React, Tailwind CSS v4, shadcn/ui, ESLint 9
- **Backend**: Next.js API routes, PostgreSQL, Drizzle ORM
- **Auth**: Google OAuth 2.0
- **Infrastructure**: GitHub, Vercel, Sentry
- **Package Manager**: npm

## Getting Started

### Quick Start (UI Preview)

To quickly see the app running locally:

1. **Install dependencies:**
```bash
npm install
```

2. **Create `.env.local` file:**
```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
```

3. **Start the dev server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the UI!

> **Note:** For full functionality (auth, database), see the [Quick Start Guide](./QUICKSTART.md)

### Full Setup

See [QUICKSTART.md](./QUICKSTART.md) for detailed instructions including:
- PostgreSQL setup
- Database migrations
- Google OAuth configuration
- Trading account integrations

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npm run test:e2e` - Run E2E tests
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Drizzle Studio

## Project Structure

```
/app
  /api - API routes
  /dashboard - Dashboard pages
  /accounts - Account management
  /trades - Trade management
  /approvals - Approval workflows
/components
  /ui - shadcn/ui components
  /trades - Trade-related components
  /approvals - Approval-related components
/lib
  /db - Database schema and connection
  /services - Business logic services
  /utils - Utility functions
/tests
  /unit - Unit tests
  /e2e - E2E tests
```


