import { dbClient, eq, and, or, sql } from 'database'
import { MealType } from 'domain-clean/enums'
import { OperationDayMealTypeDetail } from 'domain-clean/operation-day-meal-type-detail/operation-day-meal-type-detail.entity'

import { operationDayMealTypeDetailTable, OperationDayMealTypeDetailInput } from '../schema'

export const buildOperationDayMealTypeDetail = (data: typeof operationDayMealTypeDetailTable.$inferSelect): OperationDayMealTypeDetail => {
  return new OperationDayMealTypeDetail({
    ...data,
    mealType: data.mealType as MealType,
  })
}

export class OperationDayMealTypeDetailRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: OperationDayMealTypeDetailInput) {
    const [detail] = await this._context
      .insert(operationDayMealTypeDetailTable)
      .values(data)
      .returning()

    return buildOperationDayMealTypeDetail(detail)
  }

  async update(data: OperationDayMealTypeDetailInput & { id: string }) {
    const [detail] = await this._context
      .update(operationDayMealTypeDetailTable)
      .set(data)
      .where(eq(operationDayMealTypeDetailTable.id, data.id))
      .returning()

    return buildOperationDayMealTypeDetail(detail)
  }

  async findByOperationDayId(operationDayId: string) {
    const details = await this._context
      .select()
      .from(operationDayMealTypeDetailTable)
      .where(eq(operationDayMealTypeDetailTable.operationDayId, operationDayId))

    return details.map(buildOperationDayMealTypeDetail)
  }

  async delete(id: string) {
    await this._context
      .delete(operationDayMealTypeDetailTable)
      .where(eq(operationDayMealTypeDetailTable.id, id))
  }

  async deleteByOperationDayAndMealType(operationDayId: string, mealType: MealType) {
    await this._context
      .delete(operationDayMealTypeDetailTable)
      .where(
        and(
          eq(operationDayMealTypeDetailTable.operationDayId, operationDayId),
          eq(operationDayMealTypeDetailTable.mealType, mealType)
        )
      )
  }

  async upsert(data: OperationDayMealTypeDetailInput & { operationDayId: string }) {
    const [detail] = await this._context
      .insert(operationDayMealTypeDetailTable)
      .values(data)
      .onConflictDoUpdate({
        target: [operationDayMealTypeDetailTable.operationDayId, operationDayMealTypeDetailTable.mealType],
        set: {
          quantity: data.quantity,
        }
      })
      .returning()

    return buildOperationDayMealTypeDetail(detail)
  }

  async upsertMany(data: (OperationDayMealTypeDetailInput & { operationDayId: string })[]) {
    if (data.length === 0) return []

    const details = await this._context
      .insert(operationDayMealTypeDetailTable)
      .values(data)
      .onConflictDoUpdate({
        target: [operationDayMealTypeDetailTable.operationDayId, operationDayMealTypeDetailTable.mealType],
        set: {
          quantity: sql`excluded.quantity`,
        }
      })
      .returning()

    return details.map(buildOperationDayMealTypeDetail)
  }

  async deleteMany(conditions: { operationDayId: string; mealType: MealType }[]) {
    if (conditions.length === 0) return

    const whereConditions = conditions.map(condition =>
      and(
        eq(operationDayMealTypeDetailTable.operationDayId, condition.operationDayId),
        eq(operationDayMealTypeDetailTable.mealType, condition.mealType)
      )
    )

    await this._context
      .delete(operationDayMealTypeDetailTable)
      .where(or(...whereConditions))
  }
}
