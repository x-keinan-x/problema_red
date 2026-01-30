import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, boolean, text } from 'drizzle-orm/pg-core'

import { foodCategoryMealTypeTuple } from './food-category-meal-type-tuple'
import { productTable } from './product'

export const foodCategoryMealTypeTupleToProductsTable = pgTable(
  'food_categories_meal_type_tuples_to_products',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    foodCategoryMealTypeTupleId: uuid('food_category_meal_type_id')
      .notNull()
      .references(() => foodCategoryMealTypeTuple.id),
    productId: uuid('product_id')
      .notNull()
      .references(() => productTable.id),
    isPrimary: boolean('is_primary').notNull().default(false),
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
    // }, (table) => ({
    //   // Constraint básico - la validación de isPrimary se manejará en el código
    //   foodCategoryMealTypeProductUnique: unique().on(table.foodCategoryMealTypeTupleId, table.productId)
    // }))
  },
)

export const foodCategoryMealTypeTupleToProductsRelations = relations(
  foodCategoryMealTypeTupleToProductsTable,
  ({ one }) => ({
    foodCategoryMealTypeTuple: one(foodCategoryMealTypeTuple, {
      fields: [foodCategoryMealTypeTupleToProductsTable.foodCategoryMealTypeTupleId],
      references: [foodCategoryMealTypeTuple.id],
    }),
    product: one(productTable, {
      fields: [foodCategoryMealTypeTupleToProductsTable.productId],
      references: [productTable.id],
    }),
  }),
)

export type FoodCategoryMealTypeTupleToProducts =
  typeof foodCategoryMealTypeTupleToProductsTable.$inferSelect

export type FoodCategoryMealTypeTupleToProductsInput =
  typeof foodCategoryMealTypeTupleToProductsTable.$inferInsert
