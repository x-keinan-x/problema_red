import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text } from 'drizzle-orm/pg-core'

import { descriptionTable } from './description'
import { productTable } from './product'

export const productDescriptionTable = pgTable('product_descriptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  productId: uuid('product_id')
    .notNull()
    .references(() => productTable.id),
  descriptionId: uuid('description_id')
    .notNull()
    .references(() => descriptionTable.id),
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

export const productDescriptionRelations = relations(productDescriptionTable, ({ one }) => ({
  product: one(productTable, {
    fields: [productDescriptionTable.productId],
    references: [productTable.id],
  }),
  description: one(descriptionTable, {
    fields: [productDescriptionTable.descriptionId],
    references: [descriptionTable.id],
  }),
}))

export type ProductDescription = typeof productDescriptionTable.$inferSelect

export type ProductDescriptionInput = typeof productDescriptionTable.$inferInsert