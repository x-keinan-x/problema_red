import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text, varchar, serial } from 'drizzle-orm/pg-core'

import { adjustmentTypeEnum } from './enums'
import { inventoryAdjustmentTable } from './inventory-adjustments'

export const inventoryAdjustmentReasonTable = pgTable('inventory_adjustment_reasons', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  label: varchar('label').notNull(),
  adjustmentType: adjustmentTypeEnum('adjustment_type').notNull(),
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

export const inventoryAdjustmentReasonRelations = relations(
  inventoryAdjustmentReasonTable,
  ({ many }) => ({
    material: many(inventoryAdjustmentTable),
  }),
)

export type InventoryAdjustmentReason = typeof inventoryAdjustmentReasonTable.$inferSelect

export type InventoryAdjustmentReasonInput = typeof inventoryAdjustmentReasonTable.$inferInsert

export type InventoryAdjustmentReasonUpdate = Partial<InventoryAdjustmentReasonInput> & {
  id: string
}
