import { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import { DrizzleAdapter } from '@auth/drizzle-adapter'
import { getDb } from '@/lib/db'

// Only use adapter if database is configured
const getAdapter = () => {
  if (!process.env.DATABASE_URL) {
    return undefined
  }
  try {
    const db = getDb()
    return DrizzleAdapter(db)
  } catch {
    // Return undefined if DB not configured - will use JWT strategy instead
    return undefined
  }
}

export const authOptions: NextAuthOptions = {
  adapter: getAdapter(),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user && user) {
        session.user.id = user.id
      }
      return session
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
  session: {
    strategy: process.env.DATABASE_URL ? 'database' : 'jwt',
  },
}


