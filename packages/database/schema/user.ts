import { UserStatus } from 'domain-clean/enums'
import { sql, relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, varchar, integer } from 'drizzle-orm/pg-core'

import { entryDispatchGuideTable } from './entry-dispatch-guide'
import { userStatusEnum } from './enums/user-status'
import { notificationTable } from './notification'
import { userToCenterTable } from './user-to-center'
import { userToOfferorTable } from './user-to-offeror'

export const userTable = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  firebaseUID: varchar('firebase_uid').notNull().unique(),
  firstName: varchar('first_name').notNull(),
  fatherLastName: varchar('father_last_name').notNull(),
  motherLastName: varchar('mother_last_name').notNull(),
  rut: varchar('rut').notNull().unique(),
  email: varchar('email').notNull().unique(),
  phone: varchar('phone'),
  status: userStatusEnum('status').notNull().default(UserStatus.PENDING_PASSWORD),
  roles: integer('roles')
    .array()
    .notNull()
    .default(sql`'{}'`), // Default to an empty array
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' }),
})

export const userRelations = relations(userTable, ({ many }) => ({
  userToOfferors: many(userToOfferorTable),
  userToCenters: many(userToCenterTable),
  notifications: many(notificationTable),
  entryDispatchGuides: many(entryDispatchGuideTable),
}))

export type User = typeof userTable.$inferSelect

export type UserInput = typeof userTable.$inferInsert

export type UserUpdate = Partial<UserInput> & { id: string }
