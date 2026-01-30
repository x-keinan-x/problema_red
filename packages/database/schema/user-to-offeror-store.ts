import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, primaryKey } from 'drizzle-orm/pg-core'

import { offerorStoreTable } from './offeror-store'
import { userTable } from './user'

export const userToOfferorStoreTable = pgTable(
  'user_to_offeror_store',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => userTable.id, { onDelete: 'cascade' }),
    offerorStoreId: uuid('offeror_store_id')
      .notNull()
      .references(() => offerorStoreTable.id),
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
  (table) => [primaryKey({ columns: [table.userId, table.offerorStoreId] })],
)

export const userToOfferorStoreRelations = relations(userToOfferorStoreTable, ({ one }) => ({
  user: one(userTable, {
    fields: [userToOfferorStoreTable.userId],
    references: [userTable.id],
  }),
  offerorStore: one(offerorStoreTable, {
    fields: [userToOfferorStoreTable.offerorStoreId],
    references: [offerorStoreTable.id],
  }),
}))

export type UserToOfferorStore = typeof userToOfferorStoreTable.$inferSelect

export type UserToOfferorStoreInput = typeof userToOfferorStoreTable.$inferInsert
