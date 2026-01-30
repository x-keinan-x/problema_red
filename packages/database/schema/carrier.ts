import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, varchar, text } from 'drizzle-orm/pg-core'

import { offerorTable } from './offeror'

export const carrierTable = pgTable('carriers', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name').notNull(),
  rut: varchar('rut'),
  phone: varchar('phone'),
  offerorId: uuid('offeror_id').references(() => offerorTable.id),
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

export const carrierRelations = relations(carrierTable, ({ one }) => ({
  offeror: one(offerorTable, {
    fields: [carrierTable.offerorId],
    references: [offerorTable.id],
  }),
}))

export type Carrier = typeof carrierTable.$inferSelect

export type CarrierInput = typeof carrierTable.$inferInsert
