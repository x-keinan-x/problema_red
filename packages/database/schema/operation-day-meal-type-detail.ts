import { relations } from 'drizzle-orm'
import { pgTable, uuid, integer, timestamp, unique } from 'drizzle-orm/pg-core'

import { MealTypeEnum } from './enums'
import { operationDayTable } from './operation-day'

export const operationDayMealTypeDetailTable = pgTable('operation_day_meal_type_details', {
  id: uuid('id').primaryKey().defaultRandom(),
  operationDayId: uuid('operation_day_id').notNull().references(() => operationDayTable.id),
  mealType: MealTypeEnum('meal_type').notNull(),
  quantity: integer('quantity').notNull().default(0),
  createdAt: timestamp('created_at', { mode: 'string' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'string' }),
}, (table) => ({
  uniqueOperationDayMealType: unique().on(table.operationDayId, table.mealType),
}))

export type OperationDayMealTypeDetail = typeof operationDayMealTypeDetailTable.$inferSelect

export type OperationDayMealTypeDetailInput = typeof operationDayMealTypeDetailTable.$inferInsert

export const operationDayMealTypeDetailRelations = relations(operationDayMealTypeDetailTable, ({ one }) => ({
  operationDay: one(operationDayTable, {
    fields: [operationDayMealTypeDetailTable.operationDayId],
    references: [operationDayTable.id],
  }),
}))
