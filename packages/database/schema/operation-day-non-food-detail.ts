import { relations } from 'drizzle-orm'
import { pgTable, uuid, integer, timestamp, unique } from 'drizzle-orm/pg-core'

import { familyTable } from './family'
import { operationDayTable } from './operation-day'

export const operationDayNonFoodDetailTable = pgTable('operation_day_non_food_details', {
  id: uuid('id').primaryKey().defaultRandom(),
  operationDayId: uuid('operation_day_id').notNull().references(() => operationDayTable.id),
  familyId: uuid('family_id').notNull().references(() => familyTable.id),
  quantity: integer('quantity').notNull().default(0),
  createdAt: timestamp('created_at', { mode: 'string' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'string' }),
}, (table) => ({
  uniqueOperationDayNonFoodDetail: unique().on(table.operationDayId, table.familyId),
}))

export type OperationDayNonFoodDetail = typeof operationDayNonFoodDetailTable.$inferSelect

export type OperationDayNonFoodDetailInput = typeof operationDayNonFoodDetailTable.$inferInsert

export const operationDayNonFoodDetailRelations = relations(operationDayNonFoodDetailTable, ({ one }) => ({
  operationDay: one(operationDayTable, {
    fields: [operationDayNonFoodDetailTable.operationDayId],
    references: [operationDayTable.id],
  }),
  family: one(familyTable, {
    fields: [operationDayNonFoodDetailTable.familyId],
    references: [familyTable.id],
  }),
}))
