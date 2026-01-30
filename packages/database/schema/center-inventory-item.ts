import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, integer, boolean } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { centerSupplyRequestTable } from './center-supply-request'
import { warehouseInventoryItemTable } from './warehouse-inventory-item'

export const centerInventoryItemTable = pgTable('center_inventory_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id),
  centerSupplyRequestId: uuid('center_supply_request_id')
    .references(() => centerSupplyRequestTable.id),
  warehouseInventoryItemId: uuid('warehouse_inventory_item_id')
    .notNull()
    .references(() => warehouseInventoryItemTable.id),
  dueDate: timestamp('due_date', {
    withTimezone: true,
    mode: 'string',
  }),
  deliveryDate: timestamp('delivery_date', {
    withTimezone: true,
    mode: 'string',
  }),
  stock: integer('stock').notNull(),
  daysCovered: integer('days_covered').notNull(),
  isAssigned: boolean('is_assigned').notNull().default(false),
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

export const centerInventoryItemRelations = relations(centerInventoryItemTable, ({ one }) => ({
  center: one(centerTable, {
    fields: [centerInventoryItemTable.centerId],
    references: [centerTable.id],
  }),
  centerSupplyRequest: one(centerSupplyRequestTable, {
    fields: [centerInventoryItemTable.centerSupplyRequestId],
    references: [centerSupplyRequestTable.id],
  }),
  warehouseInventoryItem: one(warehouseInventoryItemTable, {
    fields: [centerInventoryItemTable.warehouseInventoryItemId],
    references: [warehouseInventoryItemTable.id],
  }),
}))

export type CenterInventoryItem = typeof centerInventoryItemTable.$inferSelect

export type CenterInventoryItemInput = typeof centerInventoryItemTable.$inferInsert
