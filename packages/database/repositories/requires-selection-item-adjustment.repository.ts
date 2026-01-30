import {
  dbClient,
  eq,
  isNull,
  and,
  sql,
  ilike,
  buildInventoryAdjustmentReason,
  buildRequiresSelectionItem,
} from 'database'
import { AdjustmentType } from 'domain-clean/enums'
import { RequiresSelectionItemAdjustment as RequiresSelectionItemAdjustmentEntity } from 'domain-clean/requires-selection-item-adjustment/requires-selection-item-adjustment.entity'

import {
  RequiresSelectionItemAdjustmentInput,
  requiresSelectionItemAdjustmentTable,
  RequiresSelectionItemAdjustmentUpdate,
  RequiresSelectionItemAdjustment as RequiresSelectionItemAdjustmentSchema,
  InventoryAdjustmentReason,
  RequiresSelectionItem,
} from '../schema'

type RequiresSelectionItemAdjustmentWithRelations = RequiresSelectionItemAdjustmentSchema & {
  inventoryAdjustmentReason?: InventoryAdjustmentReason
  requiresSelectionItem?: RequiresSelectionItem
}

export const buildRequiresSelectionItemAdjustment = (
  data: RequiresSelectionItemAdjustmentWithRelations,
): RequiresSelectionItemAdjustmentEntity => {
  return new RequiresSelectionItemAdjustmentEntity({
    ...data,
    adjustmentType: data.adjustmentType as AdjustmentType,
    inventoryAdjustmentReason: data.inventoryAdjustmentReason
      ? buildInventoryAdjustmentReason(data.inventoryAdjustmentReason)
      : null,
    requiresSelectionItem: data.requiresSelectionItem
      ? buildRequiresSelectionItem(data.requiresSelectionItem)
      : null,
  })
}

export class RequiresSelectionItemAdjustmentRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { search?: string; adjustmentType?: AdjustmentType }) {
    const { search, adjustmentType } = filters ?? {}

    return and(
      isNull(requiresSelectionItemAdjustmentTable.deletedAt),
      search ? ilike(requiresSelectionItemAdjustmentTable.createdBy, `%${search}%`) : undefined,
      adjustmentType
        ? eq(requiresSelectionItemAdjustmentTable.adjustmentType, adjustmentType)
        : undefined,
    )
  }

  async create(
    data: RequiresSelectionItemAdjustmentInput,
  ): Promise<RequiresSelectionItemAdjustmentEntity> {
    const [requiresSelectionItemAdjustment] = await this._context
      .insert(requiresSelectionItemAdjustmentTable)
      .values(data)
      .returning()

    if (!requiresSelectionItemAdjustment) {
      throw new Error('Error creating requires selection item adjustment')
    }

    return buildRequiresSelectionItemAdjustment(requiresSelectionItemAdjustment)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      adjustmentType?: AdjustmentType
    }
    includeRelations?: {
      inventoryAdjustmentReason?: boolean
    }
  }): Promise<RequiresSelectionItemAdjustmentEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const requiresSelectionItemAdjustments =
      await this._context.query.requiresSelectionItemAdjustmentTable.findMany({
        limit,
        offset,
        where: this.buildWhereClause(filters),
        with: {
          inventoryAdjustmentReason: includeRelations?.inventoryAdjustmentReason ? true : undefined,
        },
        orderBy: (guide, { desc }) => [desc(guide.createdAt)],
      })

    return requiresSelectionItemAdjustments.map(buildRequiresSelectionItemAdjustment)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      adjustmentType?: AdjustmentType
    }
    includeRelations?: {
      inventoryAdjustmentReason?: boolean
    }
  }): Promise<{
    requiresSelectionItemAdjustments: RequiresSelectionItemAdjustmentEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const requiresSelectionItemAdjustments = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count()

    return {
      requiresSelectionItemAdjustments,
      totalCount,
    }
  }

  async count(): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(requiresSelectionItemAdjustmentTable)
      .where(this.buildWhereClause())

    return Number(count)
  }

  async update(
    data: RequiresSelectionItemAdjustmentUpdate,
  ): Promise<RequiresSelectionItemAdjustmentEntity> {
    const [updatedRequiresSelectionItemAdjustment] = await this._context
      .update(requiresSelectionItemAdjustmentTable)
      .set(data)
      .where(eq(requiresSelectionItemAdjustmentTable.id, data.id))
      .returning()

    if (!updatedRequiresSelectionItemAdjustment) {
      throw new Error('Requires selection item adjustment not found')
    }

    return buildRequiresSelectionItemAdjustment(updatedRequiresSelectionItemAdjustment)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<RequiresSelectionItemAdjustmentEntity> {
    const [deletedRequiresSelectionItemAdjustment] = await this._context
      .update(requiresSelectionItemAdjustmentTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(requiresSelectionItemAdjustmentTable.id, id))
      .returning()

    if (!deletedRequiresSelectionItemAdjustment) {
      throw new Error('Requires selection item adjustment not found')
    }

    return buildRequiresSelectionItemAdjustment(deletedRequiresSelectionItemAdjustment)
  }

  async findManyByRequiresSelectionItemId(
    id: string,
    includeRelations?: { inventoryAdjustmentReason?: boolean },
  ): Promise<RequiresSelectionItemAdjustmentEntity[]> {
    const requiresSelectionItemAdjustments =
      await this._context.query.requiresSelectionItemAdjustmentTable.findMany({
        where: and(
          isNull(requiresSelectionItemAdjustmentTable.deletedAt),
          eq(requiresSelectionItemAdjustmentTable.requiresSelectionItemId, id),
        ),
        with: {
          inventoryAdjustmentReason: includeRelations?.inventoryAdjustmentReason ? true : undefined,
        },
        orderBy: (row, { desc }) => [desc(row.createdAt)],
      })

    return requiresSelectionItemAdjustments.map(buildRequiresSelectionItemAdjustment)
  }

  async getPositiveAndNegativeCountById(id: string): Promise<{
    countPositive: number
    countNegative: number
  }> {
    const [result] = await this._context
      .select({
        countPositive: sql<number>`
        SUM(CASE WHEN ${requiresSelectionItemAdjustmentTable.adjustmentType} = ${AdjustmentType.POSITIVE} THEN 1 ELSE 0 END)
      `,
        countNegative: sql<number>`
        SUM(CASE WHEN ${requiresSelectionItemAdjustmentTable.adjustmentType} = ${AdjustmentType.NEGATIVE} THEN 1 ELSE 0 END)
      `,
      })
      .from(requiresSelectionItemAdjustmentTable)
      .where(
        and(
          isNull(requiresSelectionItemAdjustmentTable.deletedAt),
          eq(requiresSelectionItemAdjustmentTable.requiresSelectionItemId, id),
        ),
      )

    return {
      countPositive: Number(result.countPositive),
      countNegative: Number(result.countNegative),
    }
  }
}
