import { dbClient, eq, sql } from 'database'
import { Weekday } from 'domain-clean/enums'
import { OperationDay } from 'domain-clean/operation-day/operation-day.entity'

import { operationDayTable, OperationDayInput, OperationDay as OperationDaySchema } from '../schema'
import { OperationDayMealTypeDetail as OperationDayMealTypeDetailSchema } from '../schema/operation-day-meal-type-detail'
import { OperationDayNonFoodDetail as OperationDayNonFoodDetailSchema } from '../schema/operation-day-non-food-detail'
import { buildOperationDayMealTypeDetail } from './operation-day-meal-type-detail.repository'
import { buildOperationDayNonFoodDetail } from './operation-day-non-food-detail.repository'

export const buildOperationDay = (data: OperationDaySchema & { 
  mealTypeDetails?: OperationDayMealTypeDetailSchema[]
  nonFoodDetails?: OperationDayNonFoodDetailSchema[]
}): OperationDay => {
  return new OperationDay({
    ...data,
    dayOfWeek: data.dayOfWeek as Weekday,
    mealTypeDetails: data.mealTypeDetails?.map(buildOperationDayMealTypeDetail) || [],
    nonFoodDetails: data.nonFoodDetails?.map(buildOperationDayNonFoodDetail) || [],
  })
}

export class OperationDayRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async createMany(data: OperationDayInput[]) {
    const operationDays = await this._context
      .insert(operationDayTable)
      .values(data)
      .returning()

    return operationDays.map(operationDay => buildOperationDay(operationDay))
  }

  async findByCenterConfigurationId(centerConfigurationId: string) {
    const operationDays = await this._context
      .select()
      .from(operationDayTable)
      .where(eq(operationDayTable.centerConfigurationId, centerConfigurationId))

    return operationDays.map(operationDay => buildOperationDay(operationDay))
  }

  async update(data: Partial<OperationDayInput> & { id: string }) {
    const [operationDay] = await this._context
      .update(operationDayTable)
      .set(data)
      .where(eq(operationDayTable.id, data.id))
      .returning()

    return buildOperationDay(operationDay)
  }

  async upsert(data: OperationDayInput) {
    const [operationDay] = await this._context
      .insert(operationDayTable)
      .values(data)
      .onConflictDoUpdate({
        target: [operationDayTable.centerConfigurationId, operationDayTable.dayOfWeek],
        set: {
          isActive: data.isActive,
        }
      })
      .returning()

    return buildOperationDay(operationDay)
  }

  async upsertMany(data: OperationDayInput[]) {
    if (data.length === 0) return []

    const operationDays = await this._context
      .insert(operationDayTable)
      .values(data)
      .onConflictDoUpdate({
        target: [operationDayTable.centerConfigurationId, operationDayTable.dayOfWeek],
        set: {
          isActive: sql`excluded.is_active`,
        }
      })
      .returning()

    return operationDays.map(operationDay => buildOperationDay(operationDay))
  }
}
