import { pgTable, text, timestamp, uuid, boolean, decimal, integer, pgEnum } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

// Enums
export const userRoleEnum = pgEnum('user_role', ['employee', 'manager', 'compliance', 'admin'])
export const tradingProviderEnum = pgEnum('trading_provider', ['etrade', 'robinhood'])
export const tradeTypeEnum = pgEnum('trade_type', ['buy', 'sell'])
export const tradeStatusEnum = pgEnum('trade_status', ['pending', 'manager_approved', 'compliance_approved', 'executed', 'rejected', 'expired'])
export const approvalStatusEnum = pgEnum('approval_status', ['pending', 'approved', 'rejected', 'expired'])

// Users table - Google OAuth only, no password
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name'),
  googleId: text('google_id').notNull().unique(),
  image: text('image'),
  role: userRoleEnum('role').notNull().default('employee'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Trading accounts
export const tradingAccounts = pgTable('trading_accounts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  provider: tradingProviderEnum('provider').notNull(),
  accountId: text('account_id').notNull(),
  accessToken: text('access_token').notNull(),
  refreshToken: text('refresh_token'),
  tokenExpiresAt: timestamp('token_expires_at'),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Holdings
export const holdings = pgTable('holdings', {
  id: uuid('id').defaultRandom().primaryKey(),
  accountId: uuid('account_id').notNull().references(() => tradingAccounts.id, { onDelete: 'cascade' }),
  symbol: text('symbol').notNull(),
  quantity: decimal('quantity', { precision: 10, scale: 4 }).notNull(),
  purchaseDate: timestamp('purchase_date').notNull(),
  purchasePrice: decimal('purchase_price', { precision: 10, scale: 2 }).notNull(),
  currentPrice: decimal('current_price', { precision: 10, scale: 2 }),
  lastSyncedAt: timestamp('last_synced_at').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Trades
export const trades = pgTable('trades', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  accountId: uuid('account_id').notNull().references(() => tradingAccounts.id, { onDelete: 'cascade' }),
  symbol: text('symbol').notNull(),
  type: tradeTypeEnum('type').notNull(),
  quantity: decimal('quantity', { precision: 10, scale: 4 }).notNull(),
  price: decimal('price', { precision: 10, scale: 2 }),
  status: tradeStatusEnum('status').notNull().default('pending'),
  complianceCheckPassed: boolean('compliance_check_passed').default(false).notNull(),
  complianceCheckReason: text('compliance_check_reason'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Approvals
export const approvals = pgTable('approvals', {
  id: uuid('id').defaultRandom().primaryKey(),
  tradeId: uuid('trade_id').notNull().references(() => trades.id, { onDelete: 'cascade' }),
  approverId: uuid('approver_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  role: userRoleEnum('role').notNull(),
  status: approvalStatusEnum('status').notNull().default('pending'),
  expiresAt: timestamp('expires_at').notNull(),
  comments: text('comments'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Restricted securities
export const restrictedSecurities = pgTable('restricted_securities', {
  id: uuid('id').defaultRandom().primaryKey(),
  symbol: text('symbol').notNull().unique(),
  companyName: text('company_name'),
  restrictedUntil: timestamp('restricted_until'),
  isPermanentlyRestricted: boolean('is_permanently_restricted').default(false).notNull(),
  reason: text('reason'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  tradingAccounts: many(tradingAccounts),
  trades: many(trades),
  approvals: many(approvals),
}))

export const tradingAccountsRelations = relations(tradingAccounts, ({ one, many }) => ({
  user: one(users, {
    fields: [tradingAccounts.userId],
    references: [users.id],
  }),
  holdings: many(holdings),
  trades: many(trades),
}))

export const holdingsRelations = relations(holdings, ({ one }) => ({
  account: one(tradingAccounts, {
    fields: [holdings.accountId],
    references: [tradingAccounts.id],
  }),
}))

export const tradesRelations = relations(trades, ({ one, many }) => ({
  user: one(users, {
    fields: [trades.userId],
    references: [users.id],
  }),
  account: one(tradingAccounts, {
    fields: [trades.accountId],
    references: [tradingAccounts.id],
  }),
  approvals: many(approvals),
}))

export const approvalsRelations = relations(approvals, ({ one }) => ({
  trade: one(trades, {
    fields: [approvals.tradeId],
    references: [trades.id],
  }),
  approver: one(users, {
    fields: [approvals.approverId],
    references: [users.id],
  }),
}))


