import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, integer, boolean } from 'drizzle-orm/pg-core'

import { offerTable } from './offer'
import { warehouseInventoryItemTable } from './warehouse-inventory-item'

export const offerItemTable = pgTable('offer_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  warehouseInventoryItemId: uuid('warehouse_inventory_item_id')
    .notNull()
    .references(() => warehouseInventoryItemTable.id),
  offerId: uuid('offer_id')
    .notNull()
    .references(() => offerTable.id),
  quantity: integer('quantity').notNull(),
  isAssigned: boolean('is_assigned').notNull().default(false),
  assignedAt: timestamp('assigned_at', {
    withTimezone: true,
    mode: 'string',
  }),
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
})

export const offerItemRelations = relations(offerItemTable, ({ one }) => ({
  warehouseInventoryItem: one(warehouseInventoryItemTable, {
    fields: [offerItemTable.warehouseInventoryItemId],
    references: [warehouseInventoryItemTable.id],
  }),
  offer: one(offerTable, {
    fields: [offerItemTable.offerId],
    references: [offerTable.id],
  }),
}))

export type OfferItem = typeof offerItemTable.$inferSelect

export type OfferItemInput = typeof offerItemTable.$inferInsert
