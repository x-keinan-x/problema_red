import { Priority } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  varchar,
  text,
  boolean,
  doublePrecision,
} from 'drizzle-orm/pg-core'

import { priorityEnum, clothingSizeEnum } from './enums'
import { internalSkuDetailTable } from './internal-sku-detail'
import { productTable } from './product'

export const internalSkuTable = pgTable('internal_skus', {
  id: uuid('id').primaryKey().defaultRandom(),
  productId: uuid('product_id')
    .notNull()
    .references(() => productTable.id),
  code: varchar('code').unique(),
  priority: priorityEnum('priority').notNull().default(Priority.NORMAL),
  recoveryRate: doublePrecision('recovery_rate'),
  recoveryRateDeletedReason: text('recovery_rate_deleted_reason'),
  size: clothingSizeEnum('size'),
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

export const internalSkuRelations = relations(internalSkuTable, ({ one }) => ({
  product: one(productTable, {
    fields: [internalSkuTable.productId],
    references: [productTable.id],
  }),
  internalSkuDetail: one(internalSkuDetailTable, {
    fields: [internalSkuTable.id],
    references: [internalSkuDetailTable.internalSkuId],
  }),
}))

export type InternalSku = typeof internalSkuTable.$inferSelect

export type InternalSkuInput = typeof internalSkuTable.$inferInsert

export type InternalSkuUpdate = Partial<InternalSkuInput> & { id: string }
