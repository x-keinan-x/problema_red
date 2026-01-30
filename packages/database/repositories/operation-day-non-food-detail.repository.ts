import { dbClient, buildFamily, eq, and, or, sql } from 'database'
import { OperationDayNonFoodDetail } from 'domain-clean/operation-day-non-food-detail/operation-day-non-food-detail.entity'

import { Family, OperationDayNonFoodDetailInput, operationDayNonFoodDetailTable, OperationDayNonFoodDetail as OperationDayNonFoodDetailSchema } from '../schema'

export const buildOperationDayNonFoodDetail = (data: OperationDayNonFoodDetailSchema & { family?: Family }): OperationDayNonFoodDetail => {
  return new OperationDayNonFoodDetail({
    ...data,
    family: data.family ? buildFamily(data.family) : null,
  })
}

export class OperationDayNonFoodDetailRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async upsert(data: OperationDayNonFoodDetailInput & { operationDayId: string }) {
    const [detail] = await this._context
      .insert(operationDayNonFoodDetailTable)
      .values(data)
      .onConflictDoUpdate({
        target: [operationDayNonFoodDetailTable.operationDayId, operationDayNonFoodDetailTable.familyId],
        set: {
          quantity: data.quantity,
          familyId: data.familyId,
        }
      })
      .returning()

    return buildOperationDayNonFoodDetail(detail)
  }

  async findByOperationDayId(operationDayId: string) {
    const details = await this._context
      .select()
      .from(operationDayNonFoodDetailTable)
      .where(eq(operationDayNonFoodDetailTable.operationDayId, operationDayId))

    return details.map(buildOperationDayNonFoodDetail)
  }

  async delete(operationDayId: string, familyId: string) {
    await this._context
      .delete(operationDayNonFoodDetailTable)
      .where(
        and(
          eq(operationDayNonFoodDetailTable.operationDayId, operationDayId),
          eq(operationDayNonFoodDetailTable.familyId, familyId)
        )
      )
  }

  async upsertMany(data: (OperationDayNonFoodDetailInput & { operationDayId: string })[]) {
    if (data.length === 0) return []

    const details = await this._context
      .insert(operationDayNonFoodDetailTable)
      .values(data)
      .onConflictDoUpdate({
        target: [operationDayNonFoodDetailTable.operationDayId, operationDayNonFoodDetailTable.familyId],
        set: {
          quantity: sql`excluded.quantity`,
          familyId: sql`excluded.family_id`,
        }
      })
      .returning()

    return details.map(buildOperationDayNonFoodDetail)
  }

  async deleteMany(conditions: { operationDayId: string; familyId: string }[]) {
    if (conditions.length === 0) return

    const whereConditions = conditions.map(condition =>
      and(
        eq(operationDayNonFoodDetailTable.operationDayId, condition.operationDayId),
        eq(operationDayNonFoodDetailTable.familyId, condition.familyId)
      )
    )

    await this._context
      .delete(operationDayNonFoodDetailTable)
      .where(or(...whereConditions))
  }
}
