import { relations } from 'drizzle-orm'
import { pgTable, uuid, primaryKey, timestamp } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { userTable } from './user'

export const userToCenterTable = pgTable('user_to_center', {
  userId: uuid('user_id')
    .notNull()
    .references(() => userTable.id, { onDelete: 'cascade' }),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id),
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
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.centerId] }),
}))

export const userToCenterRelations = relations(userToCenterTable, ({ one }) => ({
  user: one(userTable, {
    fields: [userToCenterTable.userId],
    references: [userTable.id],
  }),
  center: one(centerTable, {
    fields: [userToCenterTable.centerId],
    references: [centerTable.id],
  }),
}))

export type UserToCenter = typeof userToCenterTable.$inferSelect

export type UserToCenterInput = typeof userToCenterTable.$inferInsert
