import { dbClient, eq, isNull, and, sql, inArray, buildInternalSku } from 'database'
import { RequiresSelectionItemStatus } from 'domain-clean/enums'
import { RequiresSelectionItem as RequiresSelectionItemEntity } from 'domain-clean/requires-selection-item/requires-selection-item.entity'

import { InternalSku, internalSkuDetailTable } from '../schema'
import {
  RequiresSelectionItemInput,
  requiresSelectionItemTable,
  RequiresSelectionItemUpdate,
  type RequiresSelectionItem,
} from '../schema/requires-selection-item'

type RequiresSelectionItemWithRelations = RequiresSelectionItem & {
  internalSku?: InternalSku
}

export const buildRequiresSelectionItem = (
  data: RequiresSelectionItemWithRelations,
): RequiresSelectionItemEntity => {
  return new RequiresSelectionItemEntity({
    ...data,
    status: data.status as RequiresSelectionItemStatus,
    internalSku: data.internalSku ? buildInternalSku(data.internalSku) : null,
  })
}

export class RequiresSelectionItemRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    entryDispatchGuideId?: string
    search?: string
    status?: RequiresSelectionItemStatus[]
    isValid?: boolean
  }) {
    const { search, status, isValid, entryDispatchGuideId } = filters ?? {}

    return and(
      isNull(requiresSelectionItemTable.deletedAt),
      entryDispatchGuideId
        ? eq(requiresSelectionItemTable.entryDispatchGuideId, entryDispatchGuideId)
        : undefined,
      search
        ? sql`
          EXISTS (
            SELECT 1
            FROM ${internalSkuDetailTable} isd
            WHERE isd.internal_sku_id = ${requiresSelectionItemTable.internalSkuId}
            AND isd.gloss ILIKE ${`%${search}%`}
          )
        `
        : undefined,
      status?.length ? inArray(requiresSelectionItemTable.status, status) : undefined,
      isValid ? eq(requiresSelectionItemTable.isValid, isValid) : undefined,
    )
  }

  async create(data: RequiresSelectionItemInput): Promise<RequiresSelectionItemEntity> {
    const [requiresSelectionItem] = await this._context
      .insert(requiresSelectionItemTable)
      .values(data)
      .returning()

    if (!requiresSelectionItem) {
      throw new Error('Error creating requires selection item')
    }

    return buildRequiresSelectionItem(requiresSelectionItem)
  }

  async getById(params: {
    id: string
    includeRelations?: {
      internalSku?: boolean
      internalSkuDetail?: boolean
    }
  }): Promise<RequiresSelectionItemEntity | null> {
    const requiresSelectionItem = await this._context.query.requiresSelectionItemTable.findFirst({
      where: (guide, { and, eq, isNull }) => and(eq(guide.id, params.id), isNull(guide.deletedAt)),
      with: {
        internalSku: params.includeRelations?.internalSku
          ? {
              with: {
                internalSkuDetail: params.includeRelations?.internalSkuDetail ? true : undefined,
              },
            }
          : undefined,
      },
    })

    return requiresSelectionItem ? buildRequiresSelectionItem(requiresSelectionItem) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      entryDispatchGuideId?: string
      search?: string
      status?: RequiresSelectionItemStatus[]
      isValid?: boolean
    }
    includeRelations?: {
      internalSku?: boolean
      internalSkuDetail?: boolean
    }
  }): Promise<RequiresSelectionItemEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const requiresSelectionItems = await this._context.query.requiresSelectionItemTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (guide, { desc }) => [desc(guide.createdAt)],
      with: {
        internalSku: includeRelations?.internalSku
          ? {
              with: {
                internalSkuDetail: includeRelations?.internalSkuDetail ? true : undefined,
              },
            }
          : undefined,
      },
    })

    return requiresSelectionItems.map(buildRequiresSelectionItem)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      entryDispatchGuideId?: string
      search?: string
      status?: RequiresSelectionItemStatus[]
      isValid?: boolean
    }
    includeRelations?: {
      internalSku?: boolean
      internalSkuDetail?: boolean
    }
  }): Promise<{
    requiresSelectionItems: RequiresSelectionItemEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const requiresSelectionItems = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count({ filters })

    return {
      requiresSelectionItems,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      search?: string
      status?: RequiresSelectionItemStatus[]
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(requiresSelectionItemTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async getRequiresSelectionItemStats(): Promise<{
    countPending: number
    countInProgress: number
    countCompleted: number
  }> {
    const [result] = await this._context
      .select({
        countPending: sql<number>`
          SUM(CASE WHEN ${requiresSelectionItemTable.status} = ${RequiresSelectionItemStatus.PENDING} THEN 1 ELSE 0 END)
        `,
        countInProgress: sql<number>`
          SUM(CASE WHEN ${requiresSelectionItemTable.status} = ${RequiresSelectionItemStatus.IN_PROGRESS} THEN 1 ELSE 0 END)
        `,
        countCompleted: sql<number>`
          SUM(CASE WHEN ${requiresSelectionItemTable.status} = ${RequiresSelectionItemStatus.COMPLETED} THEN 1 ELSE 0 END)
        `,
      })
      .from(requiresSelectionItemTable)
      .where(isNull(requiresSelectionItemTable.deletedAt))

    return {
      countPending: Number(result.countPending),
      countInProgress: Number(result.countInProgress),
      countCompleted: Number(result.countCompleted),
    }
  }

  async update(params: RequiresSelectionItemUpdate): Promise<RequiresSelectionItemEntity> {
    const [requiresSelectionItem] = await this._context
      .update(requiresSelectionItemTable)
      .set(params)
      .where(eq(requiresSelectionItemTable.id, params.id))
      .returning()

    if (!requiresSelectionItem) {
      throw new Error('Requires selection item not found')
    }

    return buildRequiresSelectionItem(requiresSelectionItem)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<RequiresSelectionItemEntity> {
    const [deletedRequiresSelectionItem] = await this._context
      .update(requiresSelectionItemTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(requiresSelectionItemTable.id, id))
      .returning()

    if (!deletedRequiresSelectionItem) {
      throw new Error('Requires selection item not found')
    }

    return buildRequiresSelectionItem(deletedRequiresSelectionItem)
  }

  async incrementSelectedAmount(params: { id: string; amount: number }) {
    const { id, amount } = params

    const requiresSelectionItem = await this._context.query.requiresSelectionItemTable.findFirst({
      where: (requiresSelectionItem, { eq }) => eq(requiresSelectionItem.id, id),
    })

    if (!requiresSelectionItem) throw new Error('RequiresSelectionItem not found')

    const newValue = (requiresSelectionItem.selectedAmount ?? 0) + amount

    const [updated] = await this._context
      .update(requiresSelectionItemTable)
      .set({ selectedAmount: newValue })
      .where(eq(requiresSelectionItemTable.id, id))
      .returning()

    return buildRequiresSelectionItem(updated)
  }

  async updateStatusBasedOnSelectedAmount(id: string): Promise<RequiresSelectionItemEntity> {
    const item = await this._context.query.requiresSelectionItemTable.findFirst({
      where: (tbl, { eq }) => eq(tbl.id, id),
    })

    if (!item) throw new Error('RequiresSelectionItem not found')

    const { selectedAmount = 0, quantity } = item

    if (quantity == null) {
      throw new Error('RequiresSelectionItem.quantity is null, cannot evaluate status')
    }

    let newStatus: RequiresSelectionItemStatus | undefined

    if (selectedAmount > 0 && selectedAmount < quantity) {
      newStatus = RequiresSelectionItemStatus.IN_PROGRESS
    } else if (selectedAmount === quantity) {
      newStatus = RequiresSelectionItemStatus.COMPLETED
    } else {
      return buildRequiresSelectionItem(item)
    }

    if (newStatus !== item.status) {
      const [updated] = await this._context
        .update(requiresSelectionItemTable)
        .set({ status: newStatus })
        .where(eq(requiresSelectionItemTable.id, id))
        .returning()

      return buildRequiresSelectionItem(updated)
    }

    return buildRequiresSelectionItem(item)
  }
}
