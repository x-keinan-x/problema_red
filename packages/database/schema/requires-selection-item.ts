import { RequiresSelectionItemStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  text,
  serial,
  integer,
  boolean,
  date,
  real,
  varchar,
} from 'drizzle-orm/pg-core'

import { entryDispatchGuideTable } from './entry-dispatch-guide'
import { entryDispatchGuideItemTable } from './entry-dispatch-guide-item'
import { requiresSelectionItemStatusEnum } from './enums'
import { internalSkuTable } from './internal-sku'
import { requiresSelectionItemAdjustmentTable } from './requires-selection-item-adjustment'

export const requiresSelectionItemTable = pgTable('requires_selection_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  entryDispatchGuideId: uuid('entry_dispatch_guide_id')
    .notNull()
    .references(() => entryDispatchGuideTable.id),
  internalSkuId: uuid('internal_sku_id')
    .notNull()
    .references(() => internalSkuTable.id),
  unitPrice: real('unit_price').notNull(),
  offerorSkuCode: varchar('offeror_sku_code'),
  expirationDate: date('expiration_date').notNull(),
  quantity: integer('quantity').notNull(),
  selectedAmount: integer('selected_quantity').notNull().default(0),
  isValid: boolean('is_valid').notNull().default(false),
  status: requiresSelectionItemStatusEnum('status')
    .notNull()
    .default(RequiresSelectionItemStatus.PENDING),
  processStartDatetime: timestamp('process_start_datetime', {
    withTimezone: true,
    mode: 'string',
  }),
  processFinishDatetime: timestamp('process_finish_datetime', {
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
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
  deletedBy: uuid('deleted_by'),
  deletedReason: text('deleted_reason'),
})

export const requiresSelectionItemRelations = relations(
  requiresSelectionItemTable,
  ({ one, many }) => ({
    entryDispatchGuide: one(entryDispatchGuideTable, {
      fields: [requiresSelectionItemTable.entryDispatchGuideId],
      references: [entryDispatchGuideTable.id],
    }),
    internalSku: one(internalSkuTable, {
      fields: [requiresSelectionItemTable.internalSkuId],
      references: [internalSkuTable.id],
    }),
    entryDispatchGuideItems: many(entryDispatchGuideItemTable),
    requiresSelectionItemAdjustments: many(requiresSelectionItemAdjustmentTable),
  }),
)

export type RequiresSelectionItem = typeof requiresSelectionItemTable.$inferSelect

export type RequiresSelectionItemInput = typeof requiresSelectionItemTable.$inferInsert

export type RequiresSelectionItemUpdate = Partial<RequiresSelectionItemInput> & { id: string }
