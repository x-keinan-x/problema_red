import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  text,
  date,
  integer,
  real,
  boolean,
  varchar,
  serial,
} from 'drizzle-orm/pg-core'

import { entryDispatchGuideTable } from './entry-dispatch-guide'
import { internalSkuTable } from './internal-sku'
import { itemsGroupTable } from './items-group'
import { packagingTable } from './packaging'
import { requiresSelectionItemTable } from './requires-selection-item'
import { warehouseInventoryItemTable } from './warehouse-inventory-item'

export const entryDispatchGuideItemTable = pgTable('entry_dispatch_guide_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  entryDispatchGuideId: uuid('entry_dispatch_guide_id')
    .notNull()
    .references(() => entryDispatchGuideTable.id),
  internalSkuId: uuid('internal_sku_id')
    .notNull()
    .references(() => internalSkuTable.id),
  packagingId: uuid('packaging_id')
    .notNull()
    .references(() => packagingTable.id),
  itemsGroupId: uuid('items_group_id').references(() => itemsGroupTable.id),
  requiresSelectionItemId: uuid('requires_selection_item_id').references(
    () => requiresSelectionItemTable.id,
  ),
  offerorSkuCode: varchar('offeror_sku_code'),
  quantity: integer('quantity').notNull(),
  expirationDate: date('expiration_date').notNull(),
  unitPrice: real('unit_price').notNull(),
  addedLater: boolean('added_later').notNull().default(false),
  weight: real('weight').notNull(),
  considerWeight: boolean('consider_weight').notNull().default(true),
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

export const entryDispatchGuideItemRelations = relations(
  entryDispatchGuideItemTable,
  ({ one, many }) => ({
    entryDispatchGuide: one(entryDispatchGuideTable, {
      fields: [entryDispatchGuideItemTable.entryDispatchGuideId],
      references: [entryDispatchGuideTable.id],
    }),
    internalSku: one(internalSkuTable, {
      fields: [entryDispatchGuideItemTable.internalSkuId],
      references: [internalSkuTable.id],
    }),
    packaging: one(packagingTable, {
      fields: [entryDispatchGuideItemTable.packagingId],
      references: [packagingTable.id],
    }),
    itemsGroup: one(itemsGroupTable, {
      fields: [entryDispatchGuideItemTable.itemsGroupId],
      references: [itemsGroupTable.id],
    }),
    requiresSelectionItem: one(requiresSelectionItemTable, {
      fields: [entryDispatchGuideItemTable.requiresSelectionItemId],
      references: [requiresSelectionItemTable.id],
    }),
    warehouseInventoryItems: many(warehouseInventoryItemTable),
  }),
)

export type EntryDispatchGuideItem = typeof entryDispatchGuideItemTable.$inferSelect

export type EntryDispatchGuideItemInput = typeof entryDispatchGuideItemTable.$inferInsert

export type EntryDispatchGuideItemUpdate = Partial<EntryDispatchGuideItemInput> & { id: string }
