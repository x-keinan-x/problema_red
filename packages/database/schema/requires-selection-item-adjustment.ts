import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text, integer, serial } from 'drizzle-orm/pg-core'

import { adjustmentTypeEnum } from './enums'
import { inventoryAdjustmentReasonTable } from './inventory-adjustment-reason'
import { requiresSelectionItemTable } from './requires-selection-item'
import { userTable } from './user'

export const requiresSelectionItemAdjustmentTable = pgTable('requires_selection_item_adjustments', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  inventoryAdjustmentReasonId: uuid('inventory_adjustment_reason_id')
    .notNull()
    .references(() => inventoryAdjustmentReasonTable.id),
  requiresSelectionItemId: uuid('requires_selection_item_id').references(
    () => inventoryAdjustmentReasonTable.id,
  ),
  quantity: integer('quantity').notNull(),
  adjustmentType: adjustmentTypeEnum('adjustment_type').notNull(),
  observation: text('observation'),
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

export const requiresSelectionItemAdjustmentRelations = relations(
  requiresSelectionItemAdjustmentTable,
  ({ one }) => ({
    inventoryAdjustmentReason: one(inventoryAdjustmentReasonTable, {
      fields: [requiresSelectionItemAdjustmentTable.inventoryAdjustmentReasonId],
      references: [inventoryAdjustmentReasonTable.id],
    }),
    requiresSelectionItem: one(requiresSelectionItemTable, {
      fields: [requiresSelectionItemAdjustmentTable.requiresSelectionItemId],
      references: [requiresSelectionItemTable.id],
    }),
  }),
)

export type RequiresSelectionItemAdjustment =
  typeof requiresSelectionItemAdjustmentTable.$inferSelect

export type RequiresSelectionItemAdjustmentInput =
  typeof requiresSelectionItemAdjustmentTable.$inferInsert

export type RequiresSelectionItemAdjustmentUpdate =
  Partial<RequiresSelectionItemAdjustmentInput> & { id: string }
