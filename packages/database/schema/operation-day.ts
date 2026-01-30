import { relations } from 'drizzle-orm'
import { pgTable, uuid, boolean, timestamp, unique } from 'drizzle-orm/pg-core'

import { centerConfigurationTable } from './center-configuration'
import { weekdayEnum } from './enums'
import { operationDayMealTypeDetailTable } from './operation-day-meal-type-detail'
import { operationDayNonFoodDetailTable } from './operation-day-non-food-detail'

export const operationDayTable = pgTable('operation_days', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerConfigurationId: uuid('center_configuration_id').notNull().references(() => centerConfigurationTable.id),
  dayOfWeek: weekdayEnum('day_of_week').notNull(),
  isActive: boolean('is_active').notNull().default(false),
  createdAt: timestamp('created_at', { mode: 'string' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'string' }),
}, (table) => ({
  uniqueCenterConfigurationDayOfWeek: unique().on(table.centerConfigurationId, table.dayOfWeek),
}))

export type OperationDay = typeof operationDayTable.$inferSelect

export type OperationDayInput = typeof operationDayTable.$inferInsert

export const operationDayRelations = relations(operationDayTable, ({ one, many }) => ({
  centerConfiguration: one(centerConfigurationTable, {
    fields: [operationDayTable.centerConfigurationId],
    references: [centerConfigurationTable.id],
  }),
  mealTypeDetails: many(operationDayMealTypeDetailTable),
  nonFoodDetails: many(operationDayNonFoodDetailTable),
}))
