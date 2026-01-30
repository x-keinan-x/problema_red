import { dbClient, buildWarehouseInventoryItem, buildWarehouseLocation, buildUser, and, sql, gte, lte, buildWarehouseSublocation } from 'database'
import { WarehouseInventoryItemLocationHistory as WarehouseInventoryItemLocationHistoryEntity } from 'domain-clean/warehouse-inventory-item-location-history/warehouse-inventory-item-location-history.entity'

import {
  WarehouseLocation,
  User,
  WarehouseInventoryItem,
  WarehouseInventoryItemLocationHistory,
  WarehouseInventoryItemLocationHistoryInput,
  warehouseInventoryItemLocationHistoryTable,
  InternalSkuDetail,
  InternalSku,
  WarehouseSublocation,
  warehouseInventoryItemTable,
  internalSkuTable,
} from '../schema'
import { calculatePagination } from '../utils'

type WarehouseInventoryItemWithExtendedRelations = WarehouseInventoryItem & {
  SKU?: (InternalSku & {
    internalSkuDetail?: InternalSkuDetail
  }) | null
  warehouseSublocation?: WarehouseSublocation | null
}

type WarehouseInventoryItemLocationHistoryWithRelations = WarehouseInventoryItemLocationHistory & {
  warehouseInventoryItem?: WarehouseInventoryItemWithExtendedRelations
  fromLocation?: WarehouseLocation
  toLocation?: WarehouseLocation
  createdByUser?: User
  fromSublocation?: WarehouseSublocation
}

export const buildWarehouseInventoryItemLocationHistory = (
  data: WarehouseInventoryItemLocationHistoryWithRelations): WarehouseInventoryItemLocationHistoryEntity => {
  return new WarehouseInventoryItemLocationHistoryEntity({
    ...data,
    warehouseInventoryItem: data.warehouseInventoryItem ? buildWarehouseInventoryItem(data.warehouseInventoryItem) : null,
    fromLocation: data.fromLocation ? buildWarehouseLocation(data.fromLocation) : null,
    toLocation: data.toLocation ? buildWarehouseLocation(data.toLocation) : null,
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
    fromSublocation: data.fromSublocation ? buildWarehouseSublocation(data.fromSublocation) : null,
  })
}

export class WarehouseInventoryItemLocationHistoryRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: WarehouseInventoryItemLocationHistoryInput) {
    const warehouseInventoryItemLocationHistory = await this._context.insert(warehouseInventoryItemLocationHistoryTable).values(data).returning()

    if (!warehouseInventoryItemLocationHistory.length) {
      throw new Error('Error in create warehouse inventory item location history')
    }

    return buildWarehouseInventoryItemLocationHistory(warehouseInventoryItemLocationHistory[0])
  }

  private buildWhereClause(filters?: {
    search?: string
    from?: string
    until?: string
  }) {
    const { search, from, until } = filters ?? {}

    return and(
      search ? sql`EXISTS (
        SELECT 1 FROM ${warehouseInventoryItemTable} wii
        JOIN ${internalSkuTable} sku ON sku.id = wii.sku_id
        WHERE wii.id = ${warehouseInventoryItemLocationHistoryTable.warehouseInventoryItemId}
        AND sku.code ILIKE ${`%${search}%`}
      )` : undefined,
      from ? gte(warehouseInventoryItemLocationHistoryTable.createdAt, from) : undefined,
      until ? lte(warehouseInventoryItemLocationHistoryTable.createdAt, until) : undefined,
    )
  }

  private async loadRelationsForItems(items: WarehouseInventoryItemLocationHistoryWithRelations[]) {
    const warehouseInventoryItemIds = items
      .map((item) => item.warehouseInventoryItem?.id)
      .filter((id): id is string => !!id)

    const warehouseInventoryItems = await this._context.query.warehouseInventoryItemTable.findMany({
      where: (warehouseInventoryItem, { inArray }) => inArray(warehouseInventoryItem.id, warehouseInventoryItemIds),
      with: {
        SKU: {
          with: {
            internalSkuDetail: true,
          },
        },
        warehouseSublocation: true,
      },
    })

    const warehouseInventoryItemMap = new Map<string, WarehouseInventoryItemWithExtendedRelations>(
      warehouseInventoryItems.map((warehouseInventoryItem) => [warehouseInventoryItem.id, warehouseInventoryItem])
    )

    for (const item of items) {
      const warehouseInventoryItem = item.warehouseInventoryItem
      if (!warehouseInventoryItem?.id) continue

      const fullWarehouseInventoryItem = warehouseInventoryItemMap.get(warehouseInventoryItem.id)
      if (fullWarehouseInventoryItem) {
        item.warehouseInventoryItem = fullWarehouseInventoryItem
      }
    }
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      from?: string
      until?: string
    }
  }): Promise<WarehouseInventoryItemLocationHistoryEntity[]> {
    const { limit, offset, filters } = params

    const warehouseInventoryItemLocationHistories = await this._context.query.warehouseInventoryItemLocationHistoryTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      with: {
        warehouseInventoryItem: true,
        fromLocation: true,
        toLocation: true,
        createdByUser: true,
        fromSublocation: true,
      },
      orderBy: (history, { desc }) => desc(history.createdAt),
    })

    await this.loadRelationsForItems(warehouseInventoryItemLocationHistories)

    return warehouseInventoryItemLocationHistories.map(buildWarehouseInventoryItemLocationHistory)
  }

  async count(params: {
    filters?: {
      search?: string
      from?: string
      until?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(warehouseInventoryItemLocationHistoryTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      from?: string
      until?: string
    }
  }): Promise<{
    warehouseInventoryItemLocationHistories: WarehouseInventoryItemLocationHistoryEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const warehouseInventoryItemLocationHistories = await this.list({ limit, offset, filters })
    const totalCount = await this.count({ filters })

    return { warehouseInventoryItemLocationHistories, totalCount }
  }
}
