import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, unique, text } from 'drizzle-orm/pg-core'

import { internalSkuDetailTable } from './internal-sku-detail'
import { sealTable } from './seal'

export const sealToInternalSkuDetailTable = pgTable(
  'seal_to_internal_sku_details',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    sealId: uuid('seal_id')
      .notNull()
      .references(() => sealTable.id, { onDelete: 'cascade' }),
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
      .$onUpdate(() => new Date().toISOString()),
    deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
    deletedBy: uuid('deleted_by'),
    deletedReason: text('deleted_reason'),
  },
  (table) => ({
    sealInternalSkuDetailUnique: unique().on(table.sealId, table.internalSkuDetailId),
  }),
)

export const sealToInternalSkuDetailRelations = relations(
  sealToInternalSkuDetailTable,
  ({ one }) => ({
    seal: one(sealTable, {
      fields: [sealToInternalSkuDetailTable.sealId],
      references: [sealTable.id],
    }),
    internalSkuDetail: one(internalSkuDetailTable, {
      fields: [sealToInternalSkuDetailTable.internalSkuDetailId],
      references: [internalSkuDetailTable.id],
    }),
  }),
)

export type SealToInternalSkuDetail = typeof sealToInternalSkuDetailTable.$inferSelect

export type SealToInternalSkuDetailInput = typeof sealToInternalSkuDetailTable.$inferInsert

export type SealToInternalSkuUpdate = Partial<SealToInternalSkuDetailInput> & { id: string }
