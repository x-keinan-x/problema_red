import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, smallint, unique, serial } from 'drizzle-orm/pg-core'

import { foodCategoryEnum } from './enums'
import { MealTypeEnum } from './enums/type-of-meal'
import { foodCategoryMealTypeTupleToProductsTable } from './food-category-meal-type-to-products'

export const foodCategoryMealTypeTuple = pgTable(
  'food_category_meal_type_tuples',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    displayId: serial('display_id').notNull().unique(),
    foodCategory: foodCategoryEnum('food_category_enum').notNull(),
    mealType: MealTypeEnum('meal_type').notNull(),
    assignmentOrder: smallint('assignment_order').notNull(),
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
  },
  (table) => ({
    categoryMealUnique: unique().on(table.foodCategory, table.mealType),
  }),
)

export const foodCategoryMealTypeTupleRelations = relations(
  foodCategoryMealTypeTuple,
  ({ many }) => ({
    foodCategoryMealTypeTupleToProducts: many(foodCategoryMealTypeTupleToProductsTable),
  }),
)

export type FoodCategoryMealTypeTuple = typeof foodCategoryMealTypeTuple.$inferSelect

export type FoodCategoryMealTypeTupleInput = typeof foodCategoryMealTypeTuple.$inferInsert

export type FoodCategoryMealTypeTupleUpdate = Partial<FoodCategoryMealTypeTupleInput> & {
  id: string
}
