import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text } from 'drizzle-orm/pg-core'

import { historyActionEnum } from './enums'
import { productTable } from './product'
import { userTable } from './user'

export const productHistoryTable = pgTable('product_history', {
  id: uuid('id').primaryKey().defaultRandom(),
  productId: uuid('product_id')
    .notNull()
    .references(() => productTable.id),
  fieldChanged: text('field_changed').notNull(),
  previousValue: text('previous_value'),
  newValue: text('new_value'),
  action: historyActionEnum('action').notNull(),
  createdBy: uuid('created_by')
    .notNull()
    .references(() => userTable.id),
  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
  note: text('note'),
})

export const productHistoryRelations = relations(
  productHistoryTable,
  ({ one }) => ({
    product: one(productTable, {
      fields: [productHistoryTable.productId],
      references: [productTable.id],
    }),
    createdByUser: one(userTable, {
      fields: [productHistoryTable.createdBy],
      references: [userTable.id],
    }),
  })
)

export type ProductHistory = typeof productHistoryTable.$inferSelect

export type ProductHistoryInput = typeof productHistoryTable.$inferInsert

export type ProductHistoryInsertInput = Omit<ProductHistoryInput, 'id' | 'createdAt'>

export type ProductHistoryUpdateInput = Partial<ProductHistoryInput> & { id: string }
