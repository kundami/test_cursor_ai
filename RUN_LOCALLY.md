# How to Run the App Locally

## Quick Start (See the UI in 3 Steps)

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
Create a file named `.env.local` in the root directory with:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=any-random-string-for-development
```

### 3. Start the Server
```bash
npm run dev
```

### 4. Open Your Browser
Go to: **http://localhost:3000**

You should see the landing page! 🎉

---

## What Works Without Database

- ✅ UI and styling (Tailwind CSS)
- ✅ Component library (shadcn/ui)
- ✅ Basic pages and routing
- ✅ Landing page

## What Requires Database Setup

- ❌ User authentication (Google OAuth)
- ❌ Trading account connections
- ❌ Trade management
- ❌ Approval workflows

---

## Full Setup (For Complete Functionality)

If you want to test the full app with authentication and database:

### Step 1: Install PostgreSQL
- Download from [postgresql.org](https://www.postgresql.org/download/)
- Or use Docker: `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres`

### Step 2: Create Database
```sql
CREATE DATABASE employee_obligations;
```

### Step 3: Update `.env.local`
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/employee_obligations
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Step 4: Run Migrations
```bash
npm run db:generate
npm run db:migrate
```

### Step 5: Start the Server
```bash
npm run dev
```

---

## Troubleshooting

**"Cannot find module" errors:**
```bash
# Make sure dependencies are installed
npm install
```

**Port 3000 already in use:**
```bash
# Use a different port
npm run dev -- -p 3001
```

**Database connection errors:**
- Make sure PostgreSQL is running
- Check your DATABASE_URL format
- Verify the database exists

**TypeScript errors:**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

---

## Next Steps

Once you have it running:
1. Explore the UI components
2. Set up Google OAuth (see QUICKSTART.md)
3. Connect trading accounts
4. Test compliance rules
5. Test approval workflows

For detailed setup instructions, see [QUICKSTART.md](./QUICKSTART.md)


