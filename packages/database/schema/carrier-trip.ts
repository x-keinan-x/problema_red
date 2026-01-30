import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, varchar, text, integer } from 'drizzle-orm/pg-core'

import { carrierTable } from './carrier'
import { carrierTripChargeEnum } from './enums/carrier-trip-charge'
import { carrierTripTypeEnum } from './enums/carrier-trip-type'
import { scheduledStoreEntryTable } from './scheduled-store-entry'

export const carrierTripTable = pgTable('carrier_trips', {
  id: uuid('id').primaryKey().defaultRandom(),
  carrierId: uuid('carrier_id').references(() => carrierTable.id),
  quantity: integer('quantity'),
  charge: carrierTripChargeEnum('charge'),
  detail: varchar('detail'),
  type: carrierTripTypeEnum('type'),
  dueDate: timestamp('due_date', {
    withTimezone: true,
    mode: 'string',
  }),
  scheduledStoreEntryId: uuid('scheduled_store_entry_id').references(
    () => scheduledStoreEntryTable.id,
  ),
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

export const carrierTripRelations = relations(carrierTripTable, ({ one }) => ({
  carrier: one(carrierTable, {
    fields: [carrierTripTable.carrierId],
    references: [carrierTable.id],
  }),
  scheduledStoreEntry: one(scheduledStoreEntryTable, {
    fields: [carrierTripTable.scheduledStoreEntryId],
    references: [scheduledStoreEntryTable.id],
  }),
}))

export type CarrierTrip = typeof carrierTripTable.$inferSelect

export type CarrierTripInput = typeof carrierTripTable.$inferInsert
