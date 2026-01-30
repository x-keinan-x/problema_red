import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp } from 'drizzle-orm/pg-core'

import { userTable } from './user'
import { warehouseInventoryItemTable } from './warehouse-inventory-item'
import { warehouseLocationTable } from './warehouse-location'
import { warehouseSublocationTable } from './warehouse-sublocation'

export const warehouseInventoryItemLocationHistoryTable = pgTable('warehouse_inventory_item_location_history', {
  id: uuid('id').primaryKey().defaultRandom(),
  warehouseInventoryItemId: uuid('warehouse_inventory_item_id')
    .notNull()
    .references(() => warehouseInventoryItemTable.id),
  fromSublocationId: uuid('from_sublocation_id')
    .notNull()
    .references(() => warehouseSublocationTable.id),
  fromLocationId: uuid('from_location_id')
    .notNull()
    .references(() => warehouseLocationTable.id),
  toLocationId: uuid('to_location_id')
    .notNull()
    .references(() => warehouseLocationTable.id),
  createdBy: uuid('created_by')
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
})

export const warehouseInventoryItemLocationHistoryRelations = relations(warehouseInventoryItemLocationHistoryTable, ({ one }) => ({
  warehouseInventoryItem: one(warehouseInventoryItemTable, {
    fields: [warehouseInventoryItemLocationHistoryTable.warehouseInventoryItemId],
    references: [warehouseInventoryItemTable.id],
  }),
  fromLocation: one(warehouseLocationTable, {
    fields: [warehouseInventoryItemLocationHistoryTable.fromLocationId],
    references: [warehouseLocationTable.id],
  }),
  toLocation: one(warehouseLocationTable, {
    fields: [warehouseInventoryItemLocationHistoryTable.toLocationId],
    references: [warehouseLocationTable.id],
  }),
  createdByUser: one(userTable, {
    fields: [warehouseInventoryItemLocationHistoryTable.createdBy],
    references: [userTable.id],
  }),
  fromSublocation: one(warehouseSublocationTable, {
    fields: [warehouseInventoryItemLocationHistoryTable.fromSublocationId],
    references: [warehouseSublocationTable.id],
  }),
}))

export type WarehouseInventoryItemLocationHistory = typeof warehouseInventoryItemLocationHistoryTable.$inferSelect

export type WarehouseInventoryItemLocationHistoryInput = typeof warehouseInventoryItemLocationHistoryTable.$inferInsert
