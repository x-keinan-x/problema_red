import { PackagingUnitMeasure } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  boolean,
  timestamp,
  text,
  serial,
  integer,
  varchar,
} from 'drizzle-orm/pg-core'

import { entryDispatchGuideItemTable } from './entry-dispatch-guide-item'
import { packagingUnitMeasureEnum } from './enums'
import { internalSkuDetailTable } from './internal-sku-detail'

export const packagingTable = pgTable('packagings', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  unitMeasure: packagingUnitMeasureEnum('unit_measure')
    .notNull()
    .default(PackagingUnitMeasure.UNIT),
  description: varchar('description').notNull(),
  quantity: integer('quantity').notNull(),
  divisible: integer('divisible').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  internalSkuDetailId: uuid('internal_sku_detail_id')
    .notNull()
    .references(() => internalSkuDetailTable.id, { onDelete: 'cascade' }),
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
  deletedAt: timestamp('deleted_at', {
    withTimezone: true,
    mode: 'string',
  }),
  deletedBy: uuid('deleted_by'),
  deletedReason: text('deleted_reason'),
})

export const packagingRelations = relations(packagingTable, ({ one, many }) => ({
  internalSkuDetail: one(internalSkuDetailTable, {
    fields: [packagingTable.internalSkuDetailId],
    references: [internalSkuDetailTable.id],
  }),
  entryDispatchGuideItems: many(entryDispatchGuideItemTable),
}))

export type Packaging = typeof packagingTable.$inferSelect

export type PackagingInput = typeof packagingTable.$inferInsert

export type PackagingUpdate = Partial<PackagingInput> & { id: string }
