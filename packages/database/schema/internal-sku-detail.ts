import { UnitOfMeasure } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  varchar,
  text,
  boolean,
  serial,
  integer,
  real,
} from 'drizzle-orm/pg-core'

import { inventoryLocationEnum, inventorySubLocationEnum, unitOfMeasureEnum } from './enums'
import { internalSkuTable } from './internal-sku'
import { packagingTable } from './packaging'
import { sealToInternalSkuDetailTable } from './seal-to-internal-sku-detail'

export const internalSkuDetailTable = pgTable('internal_sku_details', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  internalSkuId: uuid('internal_sku_id')
    .notNull()
    .references(() => internalSkuTable.id)
    .unique(),
  gloss: varchar('gloss').notNull(),
  certificateGloss: varchar('certificate_gloss'),
  volumeWeight: real('volume_weight').notNull(),
  measurementUnit: unitOfMeasureEnum('measurement_unit').notNull().default(UnitOfMeasure.GRAM),
  retirementNormDays: integer('retirement_norm_days'),
  appliesCenterBasket: boolean('applies_center_basket').notNull().default(false),
  appliesNoBasket: boolean('applies_no_basket').notNull().default(false),
  appliesLabels: boolean('applies_labels').notNull().default(false),
  appliesCollation: boolean('applies_collation').notNull().default(false),
  inventoryLocation: inventoryLocationEnum('inventory_location'),
  inventorySubLocation: inventorySubLocationEnum('inventory_sub_location'),
  isActive: boolean('is_active').notNull().default(true),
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

export const internalSkuDetailRelations = relations(internalSkuDetailTable, ({ one, many }) => ({
  internalSku: one(internalSkuTable, {
    fields: [internalSkuDetailTable.internalSkuId],
    references: [internalSkuTable.id],
  }),
  packagings: many(packagingTable),
  sealToInternalSkuDetails: many(sealToInternalSkuDetailTable),
}))

export type InternalSkuDetail = typeof internalSkuDetailTable.$inferSelect

export type InternalSkuDetailInput = typeof internalSkuDetailTable.$inferInsert
