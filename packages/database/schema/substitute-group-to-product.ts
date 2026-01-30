import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, varchar } from 'drizzle-orm/pg-core'

import { productTable } from './product'
import { substituteGroupTable } from './substitute-group'

export const substituteGroupToProductTable = pgTable('substitute_groups_to_products', {
  id: uuid('id').primaryKey().defaultRandom(),
  substituteGroupId: uuid('substitute_group_id')
    .notNull()
    .references(() => substituteGroupTable.id),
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

export const substituteGroupToProductRelations = relations(substituteGroupToProductTable, ({ one }) => ({
  substituteGroup: one(substituteGroupTable, {
    fields: [substituteGroupToProductTable.substituteGroupId],
    references: [substituteGroupTable.id],
  }),
  product: one(productTable, {
    fields: [substituteGroupToProductTable.productId],
    references: [productTable.id],
  }),
}))

export type SubstituteGroupToProduct = typeof substituteGroupToProductTable.$inferSelect

export type SubstituteGroupToProductInput = typeof substituteGroupToProductTable.$inferInsert

