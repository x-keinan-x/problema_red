import { InventoryAdjustmentStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text, serial } from 'drizzle-orm/pg-core'

import { adjustmentTypeEnum, inventoryAdjustmentStatusEnum } from './enums'
import { inventoryAdjustmentTable } from './inventory-adjustments'
import { userTable } from './user'

export const inventoryAdjustmentGroupTable = pgTable('inventory_adjustment_groups', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  status: inventoryAdjustmentStatusEnum('status')
    .notNull()
    .default(InventoryAdjustmentStatus.PENDING_VALIDATION),
  adjustmentType: adjustmentTypeEnum('adjustment_type').notNull(),
  createdBy: uuid('created_by').references(() => userTable.id),
  rejectedReason: text('rejected_reason'),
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

export const inventoryAdjustmentGroupRelations = relations(
  inventoryAdjustmentGroupTable,
  ({ one, many }) => ({
    createdByUser: one(userTable, {
      fields: [inventoryAdjustmentGroupTable.createdBy],
      references: [userTable.id],
    }),
    inventoryAdjustments: many(inventoryAdjustmentTable),
  }),
)

export type InventoryAdjustmentGroup = typeof inventoryAdjustmentGroupTable.$inferSelect

export type InventoryAdjustmentGroupInput = typeof inventoryAdjustmentGroupTable.$inferInsert

export type InventoryAdjustmentGroupUpdate = Partial<InventoryAdjustmentGroupInput> & { id: string }
