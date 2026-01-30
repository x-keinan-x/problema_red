import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text } from 'drizzle-orm/pg-core'

import { interactionTypeEnum } from './enums'
import { offerorTable } from './offeror'
import { userTable } from './user'

export const offerorInteractionLogTable = pgTable('offeror_interaction_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerorId: uuid('offeror_id')
    .notNull()
    .references(() => offerorTable.id),
  interactionType: interactionTypeEnum('interaction_type').notNull(),
  interactionDate: timestamp('interaction_date', { withTimezone: true, mode: 'string' }).notNull(),
  description: text('description'),
  registeredBy: uuid('registered_by')
    .notNull()
    .references(() => userTable.id),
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
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
  deletedBy: uuid('deleted_by'),
  deletedReason: text('deleted_reason'),
})

export const offerorInteractionLogRelations = relations(
  offerorInteractionLogTable,
  ({ one }) => ({
    offeror: one(offerorTable, {
      fields: [offerorInteractionLogTable.offerorId],
      references: [offerorTable.id],
    }),
    registeredByUser: one(userTable, {
      fields: [offerorInteractionLogTable.registeredBy],
      references: [userTable.id],
    }),
  })
)

export type OfferorInteractionLog = typeof offerorInteractionLogTable.$inferSelect

export type OfferorInteractionLogInput = typeof offerorInteractionLogTable.$inferInsert

export type OfferorInteractionLogUpdateInput = Partial<OfferorInteractionLogInput> & { id: string }
