import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text } from 'drizzle-orm/pg-core'

import { historyActionEnum } from './enums'
import { offerorTable } from './offeror'
import { userTable } from './user'

export const offerorHistoryTable = pgTable('offeror_history', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerorId: uuid('offeror_id')
    .notNull()
    .references(() => offerorTable.id),
  fieldChanged: text('field_changed').notNull(),
  previousValue: text('previous_value'),
  newValue: text('new_value'),
  action: historyActionEnum('action').notNull(),
  createdBy: uuid('created_by')
    .notNull()
    .references(() => userTable.id),
  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
  note: text('note'),
})

export const offerorHistoryRelations = relations(
  offerorHistoryTable,
  ({ one }) => ({
    offeror: one(offerorTable, {
      fields: [offerorHistoryTable.offerorId],
      references: [offerorTable.id],
    }),
    createdByUser: one(userTable, {
      fields: [offerorHistoryTable.createdBy],
      references: [userTable.id],
    }),
  })
)

export type OfferorHistory = typeof offerorHistoryTable.$inferSelect

export type OfferorHistoryInput = typeof offerorHistoryTable.$inferInsert

export type OfferorHistoryInsertInput = Omit<OfferorHistoryInput, 'id' | 'createdAt'>

export type OfferorHistoryUpdateInput = Partial<OfferorHistoryInput> & { id: string }
