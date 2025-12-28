import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

// Lazy initialization - only connects when actually used
let dbInstance: ReturnType<typeof drizzle> | null = null

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is not set')
  }
  
  if (!dbInstance) {
    const connectionString = process.env.DATABASE_URL
    // Configure postgres client to disable SSL for local development
    // If your DATABASE_URL already has sslmode parameter, it will take precedence
    const client = postgres(connectionString, {
      ssl: false, // Disable SSL for local PostgreSQL instances
    })
    dbInstance = drizzle(client, { schema })
  }
  
  return dbInstance
}

// For NextAuth adapter compatibility, we need to export db directly
// But we'll only initialize it when DATABASE_URL is set
// This allows the app to start without DB for UI preview
export const db = (() => {
  if (!process.env.DATABASE_URL) {
    // Return a dummy object that will throw on use
    // This allows imports to work but will error if actually used
    return {} as ReturnType<typeof drizzle>
  }
  return getDb()
})()


