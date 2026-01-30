import { dbClient, eq, isNull, and, sql } from 'database'
import { AdjustmentType } from 'domain-clean/enums'
import { InventoryAdjustmentReason as InventoryAdjustmentReasonEntity } from 'domain-clean/inventory-adjustment-reason/inventory-adjustment-reason.entity'

import {
  InventoryAdjustmentReasonInput,
  inventoryAdjustmentReasonTable,
  InventoryAdjustmentReasonUpdate,
  InventoryAdjustmentReason as InventoryAdjustmentReasonSchema,
} from '../schema'

export const buildInventoryAdjustmentReason = (
  data: InventoryAdjustmentReasonSchema,
): InventoryAdjustmentReasonEntity => {
  return new InventoryAdjustmentReasonEntity({
    ...data,
    adjustmentType: data.adjustmentType as AdjustmentType,
  })
}

export class InventoryAdjustmentReasonRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { adjustmentType?: AdjustmentType }) {
    const { adjustmentType } = filters ?? {}

    return and(
      isNull(inventoryAdjustmentReasonTable.deletedAt),
      adjustmentType
        ? eq(inventoryAdjustmentReasonTable.adjustmentType, adjustmentType)
        : undefined,
    )
  }

  async create(data: InventoryAdjustmentReasonInput): Promise<InventoryAdjustmentReasonEntity> {
    const [inventoryAdjustmentReason] = await this._context
      .insert(inventoryAdjustmentReasonTable)
      .values(data)
      .returning()

    if (!inventoryAdjustmentReason) {
      throw new Error('Error creating inventory adjustment reason')
    }

    return buildInventoryAdjustmentReason(inventoryAdjustmentReason)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      adjustmentType?: AdjustmentType
    }
  }): Promise<InventoryAdjustmentReasonEntity[]> {
    const { limit, offset, filters } = params

    const inventoryAdjustmentReasons =
      await this._context.query.inventoryAdjustmentReasonTable.findMany({
        limit,
        offset,
        where: this.buildWhereClause(filters),
        orderBy: (guide, { desc }) => [desc(guide.createdAt)],
      })

    return inventoryAdjustmentReasons.map(buildInventoryAdjustmentReason)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      adjustmentType?: AdjustmentType
    }
  }): Promise<{
    inventoryAdjustmentReasons: InventoryAdjustmentReasonEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const inventoryAdjustmentReasons = await this.list({
      limit: pageSize,
      offset,
      filters,
    })

    const totalCount = await this.count()

    return {
      inventoryAdjustmentReasons,
      totalCount,
    }
  }

  async count(): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(inventoryAdjustmentReasonTable)
      .where(this.buildWhereClause())

    return Number(count)
  }

  async update(data: InventoryAdjustmentReasonUpdate): Promise<InventoryAdjustmentReasonEntity> {
    const [updatedInventoryAdjustmentReason] = await this._context
      .update(inventoryAdjustmentReasonTable)
      .set(data)
      .where(eq(inventoryAdjustmentReasonTable.id, data.id))
      .returning()

    if (!updatedInventoryAdjustmentReason) {
      throw new Error('Inventory adjustment reason not found')
    }

    return buildInventoryAdjustmentReason(updatedInventoryAdjustmentReason)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<InventoryAdjustmentReasonEntity> {
    const [deletedInventoryAdjustmentReason] = await this._context
      .update(inventoryAdjustmentReasonTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(inventoryAdjustmentReasonTable.id, id))
      .returning()

    if (!deletedInventoryAdjustmentReason) {
      throw new Error('Inventory adjustment reason not found')
    }

    return buildInventoryAdjustmentReason(deletedInventoryAdjustmentReason)
  }
}
