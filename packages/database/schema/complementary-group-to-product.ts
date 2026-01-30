import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, varchar } from 'drizzle-orm/pg-core'

import { complementaryGroupTable } from './complementary-group'
import { productTable } from './product'

export const complementaryGroupToProductTable = pgTable('complementary_groups_to_products', {
  id: uuid('id').primaryKey().defaultRandom(),
  complementaryGroupId: uuid('complementary_group_id')
    .notNull()
    .references(() => complementaryGroupTable.id),
  productId: uuid('product_id')
    .notNull()
    .references(() => productTable.id),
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
  deletedReason: varchar('deleted_reason'),
})

export const complementaryGroupToProductRelations = relations(complementaryGroupToProductTable, ({ one }) => ({
  complementaryGroup: one(complementaryGroupTable, {
    fields: [complementaryGroupToProductTable.complementaryGroupId],
    references: [complementaryGroupTable.id],
  }),
  product: one(productTable, {
    fields: [complementaryGroupToProductTable.productId],
    references: [productTable.id],
  }),
}))

export type ComplementaryGroupToProduct = typeof complementaryGroupToProductTable.$inferSelect

export type ComplementaryGroupToProductInput = typeof complementaryGroupToProductTable.$inferInsert

