import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, integer } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { warehouseInventoryItemTable } from './warehouse-inventory-item'

export const centerConsumptionGuideTable = pgTable('center_consumption_guides', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id),
  warehouseInventoryItemId: uuid('warehouse_inventory_item_id')
    .notNull()
    .references(() => warehouseInventoryItemTable.id),
  consumptionDate: timestamp('consumption_date', {
    withTimezone: true,
    mode: 'string',
  }),
  dueDate: timestamp('due_date', {
    withTimezone: true,
    mode: 'string',
  }),
  discount: integer('discount').notNull(),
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

export const centerConsumptionGuideRelations = relations(centerConsumptionGuideTable, ({ one }) => ({
  center: one(centerTable, {
    fields: [centerConsumptionGuideTable.centerId],
    references: [centerTable.id],
  }),
  warehouseInventoryItem: one(warehouseInventoryItemTable, {
    fields: [centerConsumptionGuideTable.warehouseInventoryItemId],
    references: [warehouseInventoryItemTable.id],
  }),
}))

export type CenterConsumptionGuide = typeof centerConsumptionGuideTable.$inferSelect

export type CenterConsumptionGuideInput = typeof centerConsumptionGuideTable.$inferInsert
