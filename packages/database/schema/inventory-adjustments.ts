import { InventoryAdjustmentStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text, integer, serial } from 'drizzle-orm/pg-core'

import { adjustmentTypeEnum, inventoryAdjustmentStatusEnum } from './enums'
import { inventoryAdjustmentGroupTable } from './inventory-adjustment-group'
import { inventoryAdjustmentReasonTable } from './inventory-adjustment-reason'
import { userTable } from './user'
import { warehouseInventoryItemTable } from './warehouse-inventory-item'

export const inventoryAdjustmentTable = pgTable('inventory_adjustments', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  warehouseInventoryItemId: uuid('warehouse_inventory_item_id')
    .notNull()
    .references(() => warehouseInventoryItemTable.id),
  inventoryAdjustmentReasonId: uuid('inventory_adjustment_reason_id')
    .notNull()
    .references(() => inventoryAdjustmentReasonTable.id),
  inventoryAdjustmentGroupId: uuid('inventory_adjustment_group_id').references(
    () => inventoryAdjustmentGroupTable.id,
  ),
  quantity: integer('quantity').notNull(),
  adjustmentType: adjustmentTypeEnum('adjustment_type').notNull(),
  status: inventoryAdjustmentStatusEnum('status')
    .notNull()
    .default(InventoryAdjustmentStatus.PENDING_VALIDATION),
  observation: text('observation'),
  rejectedReason: text('rejected_reason'),
  createdBy: uuid('created_by').references(() => userTable.id),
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

export const inventoryAdjustmentRelations = relations(inventoryAdjustmentTable, ({ one }) => ({
  warehouseInventoryItem: one(warehouseInventoryItemTable, {
    fields: [inventoryAdjustmentTable.warehouseInventoryItemId],
    references: [warehouseInventoryItemTable.id],
  }),
  inventoryAdjustmentReason: one(inventoryAdjustmentReasonTable, {
    fields: [inventoryAdjustmentTable.inventoryAdjustmentReasonId],
    references: [inventoryAdjustmentReasonTable.id],
  }),
  createdByUser: one(userTable, {
    fields: [inventoryAdjustmentTable.createdBy],
    references: [userTable.id],
  }),
  inventoryAdjustmentGroup: one(inventoryAdjustmentGroupTable, {
    fields: [inventoryAdjustmentTable.inventoryAdjustmentGroupId],
    references: [inventoryAdjustmentGroupTable.id],
  }),
}))

export type InventoryAdjustment = typeof inventoryAdjustmentTable.$inferSelect

export type InventoryAdjustmentInput = typeof inventoryAdjustmentTable.$inferInsert

export type InventoryAdjustmentUpdate = Partial<InventoryAdjustmentInput> & { id: string }
