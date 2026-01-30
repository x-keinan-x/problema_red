import { DistributionChannel, WarehouseInventoryItemStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, integer, boolean } from 'drizzle-orm/pg-core'

import { entryDispatchGuideItemTable } from './entry-dispatch-guide-item'
import { warehouseInventoryItemStatusEnum } from './enums'
import { distributionChannelEnum } from './enums/distribution-channel'
import { internalSkuTable } from './internal-sku'
import { warehouseSublocationTable } from './warehouse-sublocation'

export const warehouseInventoryItemTable = pgTable('warehouse_inventory_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  warehouseSublocationId: uuid('warehouse_sublocation_id')
    .references(() => warehouseSublocationTable.id),
  entryDispatchGuideItemId: uuid('entry_dispatch_guide_item_id')
    .notNull()
    .references(() => entryDispatchGuideItemTable.id),
  SKUId: uuid('sku_id')
    .notNull()
    .references(() => internalSkuTable.id),
  dueDate: timestamp('due_date', {
    withTimezone: true,
    mode: 'string',
  }),
  status: warehouseInventoryItemStatusEnum('status')
    .notNull()
    .default(WarehouseInventoryItemStatus.ACTIVE),
  hasRecoveryRateExemption: boolean('has_recovery_rate_exemption').notNull().default(false),
  quantity: integer('quantity'),
  availableQuantity: integer('available_quantity'),
  reservedQuantity: integer('reserved_quantity'),
  assignedQuantity: integer('assigned_quantity'),
  exitChannel: distributionChannelEnum('exit_channel').default(
    DistributionChannel.SAN_BERNARDO_WAREHOUSE,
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
})

export const warehouseInventoryItemRelations = relations(
  warehouseInventoryItemTable,
  ({ one }) => ({
    SKU: one(internalSkuTable, {
      fields: [warehouseInventoryItemTable.SKUId],
      references: [internalSkuTable.id],
    }),
    entryDispatchGuideItem: one(entryDispatchGuideItemTable, {
      fields: [warehouseInventoryItemTable.entryDispatchGuideItemId],
      references: [entryDispatchGuideItemTable.id],
    }),
    warehouseSublocation: one(warehouseSublocationTable, {
      fields: [warehouseInventoryItemTable.warehouseSublocationId],
      references: [warehouseSublocationTable.id],
    }),
  }),
)

export type WarehouseInventoryItem = typeof warehouseInventoryItemTable.$inferSelect

export type WarehouseInventoryItemInput = typeof warehouseInventoryItemTable.$inferInsert
