import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, primaryKey } from 'drizzle-orm/pg-core'

import { offerorTable } from './offeror'
import { userTable } from './user'

export const userToOfferorTable = pgTable(
  'user_to_offeror',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => userTable.id, { onDelete: 'cascade' }),
    offerorId: uuid('offeror_id')
      .notNull()
      .references(() => offerorTable.id),
    createdAt: timestamp('created_at', {
      withTimezone: true,
      mode: 'string',
    })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', {
      withTimezone: true,
      mode: 'string',
    })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date().toISOString()),
  },
  (table) => [primaryKey({ columns: [table.userId, table.offerorId] })],
)

export const userToOfferorRelations = relations(userToOfferorTable, ({ one }) => ({
  user: one(userTable, {
    fields: [userToOfferorTable.userId],
    references: [userTable.id],
  }),
  offeror: one(offerorTable, {
    fields: [userToOfferorTable.offerorId],
    references: [offerorTable.id],
  }),
}))

export type UserToOfferor = typeof userToOfferorTable.$inferSelect

export type UserToOfferorInput = typeof userToOfferorTable.$inferInsert
