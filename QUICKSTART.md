# Quick Start Guide

This guide will help you get the Employee Obligations app running locally so you can see how it works.

## Prerequisites

1. **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)
2. **npm** (comes with Node.js)
3. **PostgreSQL** (optional for initial UI preview) - Download from [postgresql.org](https://www.postgresql.org/download/)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Minimum required to see the UI
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-this-in-production

# Database (optional for initial preview)
# DATABASE_URL=postgresql://user:password@localhost:5432/employee_obligations?sslmode=disable

# Google OAuth (optional for initial preview)
# GOOGLE_CLIENT_ID=your-google-client-id
# GOOGLE_CLIENT_SECRET=your-google-client-secret
```

**For a quick preview without database/auth:**
- You can skip DATABASE_URL and Google OAuth for now
- The app will show the UI but auth features won't work yet

## Step 3: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see the landing page!

## Step 4: Full Setup (Optional - for full functionality)

### Set Up PostgreSQL

1. Install PostgreSQL locally or use a cloud service
2. Create a database:
   ```sql
   CREATE DATABASE employee_obligations;
   ```
3. Update `.env.local` with your database URL:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/employee_obligations?sslmode=disable
   ```
   
   **Note:** For local PostgreSQL instances, add `?sslmode=disable` to your DATABASE_URL to avoid SSL errors. The database connection code is also configured to disable SSL by default for local development. For production/cloud databases, you may need to enable SSL by modifying `lib/db/index.ts`.

### Run Database Migrations

```bash
npm run db:generate
npm run db:migrate
```

### Set Up Google OAuth (for authentication)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Update `.env.local`:
   ```
   GOOGLE_CLIENT_ID=your-client-id
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```

## What You'll See

- **Landing Page**: Basic welcome page
- **UI Components**: Using Tailwind CSS v4 with warmer tones
- **shadcn/ui**: Modern component library

## Next Steps

Once you have the basic app running:

1. Set up database and run migrations
2. Configure Google OAuth
3. Connect trading accounts (ETrade/Robinhood)
4. Test the compliance rules
5. Test the approval workflow

## Troubleshooting

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- -p 3001
```

### Database connection errors
- Make sure PostgreSQL is running
- Check your DATABASE_URL format
- Verify database exists
- **SSL Error**: If you see "Server does not support ssl but ssl is required", add `?sslmode=disable` to your DATABASE_URL (e.g., `postgresql://user:pass@localhost:5432/dbname?sslmode=disable`)

### TypeScript errors
```bash
# Regenerate types
npm install
```

### Build errors
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Check code quality
- `npm run db:studio` - Open database GUI (after DB setup)


