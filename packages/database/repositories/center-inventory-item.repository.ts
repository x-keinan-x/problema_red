import { dbClient, sql, eq, and, isNull } from 'database'
import { CenterInventoryItem as CenterInventoryItemEntity } from 'domain-clean/center-inventory-item/center-inventory-item.entity'

import {
  centerInventoryItemTable,
  CenterInventoryItem,
  CenterInventoryItemInput,
  Center,
  WarehouseInventoryItem,
  internalSkuTable,
  productTable,
  familyTable,
  warehouseInventoryItemTable,
} from '../schema'
import { calculatePagination } from '../utils/calculate-pagination'
import { buildCenter } from './center.repository'
import { buildWarehouseInventoryItem } from './warehouse-inventory-item.repository'

type CenterInventoryItemWithRelations = CenterInventoryItem & {
  center?: Center
  warehouseInventoryItem?: WarehouseInventoryItem
} 

export const buildCenterInventoryItem = (data: CenterInventoryItemWithRelations): CenterInventoryItemEntity => {
  return new CenterInventoryItemEntity({
    ...data,
    center: data.center ? buildCenter(data.center) : null,
    warehouseInventoryItem: data.warehouseInventoryItem ? buildWarehouseInventoryItem(data.warehouseInventoryItem) : null,
  })
}

export class CenterInventoryItemRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    centerId?: string
    isAssigned?: boolean
    isFood?: boolean
  }) {
    const { centerId, isAssigned, isFood } = filters ?? {}

    return and(
      centerId ? eq(centerInventoryItemTable.centerId, centerId) : undefined,
      isAssigned ? eq(centerInventoryItemTable.isAssigned, isAssigned) : undefined,
      isFood !== undefined
        ? sql`${centerInventoryItemTable.warehouseInventoryItemId} IN (
          select wii.id
          from ${warehouseInventoryItemTable} wii
          join ${internalSkuTable} isk on wii.sku_id = isk.id
          join ${productTable} p on isk.product_id = p.id
          join ${familyTable} f on p.family_id = f.id
          where f.is_food = ${isFood}
        )` : undefined,
    )
  }

  async deleteMany(centerSupplyRequestId: string): Promise<void> {
    await this._context
      .delete(centerInventoryItemTable)
      .where(eq(centerInventoryItemTable.centerSupplyRequestId, centerSupplyRequestId))
      .returning()
  }

  async updateMany(centerSupplyRequestId: string, data: Partial<CenterInventoryItemInput>): Promise<CenterInventoryItemEntity[]> {
    const centerInventoryItems = await this._context
      .update(centerInventoryItemTable)
      .set(data)
      .where(eq(centerInventoryItemTable.centerSupplyRequestId, centerSupplyRequestId))
      .returning()

    if (!centerInventoryItems) {
      throw new Error('Center inventory items not found')
    }

    return centerInventoryItems.map(buildCenterInventoryItem)
  }

  async findByCenterSupplyRequestId(centerSupplyRequestId: string): Promise<CenterInventoryItemEntity[]> {
    const centerInventoryItems = await this._context.query.centerInventoryItemTable.findMany({
      where: eq(centerInventoryItemTable.centerSupplyRequestId, centerSupplyRequestId),
      with: {
        warehouseInventoryItem: true,
      },
    })

    if (!centerInventoryItems) {
      throw new Error('Center inventory items not found')
    }

    return centerInventoryItems.map(buildCenterInventoryItem)
  }

  async list(params: {
    filters?: {
      centerId?: string
      isFood?: boolean
      isAssigned?: boolean
    }
  }): Promise<CenterInventoryItemEntity[]> {
    const { filters } = params

    const centerInventoryItems = await this._context.query.centerInventoryItemTable.findMany({
      where: this.buildWhereClause(filters),
      orderBy: (fields, operators) => operators.desc(fields.createdAt),
      with: {
        center: true,
        warehouseInventoryItem: {
          with: {
            SKU: {
              with: {
                internalSkuDetail: true,
              },
            },
          },
        },
      },
    })

    return centerInventoryItems.map(buildCenterInventoryItem)
  }

  async listByCenterId(params: {
    limit: number
    offset: number
    centerId: string
  }): Promise<CenterInventoryItemEntity[]> {
    const { limit, offset, centerId } = params

    const centerInventoryItems = await this._context.query.centerInventoryItemTable.findMany({
      limit,
      offset,
      where: (item, { eq }) => eq(item.centerId, centerId),
      orderBy: (item, { asc }) => asc(item.createdAt),
      with: {
        center: true,
        warehouseInventoryItem: true,
      },
    })

    return centerInventoryItems.map(buildCenterInventoryItem)
  }

  async countByCenterId(centerId: string): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(centerInventoryItemTable)
      .where(eq(centerInventoryItemTable.centerId, centerId))

    return Number(count)
  }

  async count(params: {
    filters?: {
      centerId?: string
      isFood?: boolean
      isAssigned?: boolean
    }
  }): Promise<number> {
    const { filters } = params
    const whereClause = this.buildWhereClause(filters)

    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(centerInventoryItemTable)
      .where(whereClause)

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      centerId?: string
      isFood?: boolean
      isAssigned?: boolean
    }
  }): Promise<{
    centerInventoryItems: CenterInventoryItemEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const centerInventoryItems = await this._context.query.centerInventoryItemTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (fields, operators) => operators.desc(fields.createdAt),
      with: {
        center: true,
        warehouseInventoryItem: {
          with: {
            SKU: {
              with: {
                internalSkuDetail: true,
                product: {
                  with: {
                    family: true,
                  },
                },
              },
            },
          },
        },
      },
    })

    const totalCount = await this.count({ filters })

    return {
      centerInventoryItems: centerInventoryItems.map(buildCenterInventoryItem),
      totalCount,
    }
  }

  async create(data: CenterInventoryItemInput): Promise<CenterInventoryItemEntity> {
    const [centerInventoryItem] = await this._context
      .insert(centerInventoryItemTable)
      .values(data)
      .returning()

    if (!centerInventoryItem) {
      throw new Error('Error creating center inventory item')
    }

    return buildCenterInventoryItem(centerInventoryItem)
  }

  async update(params: Partial<CenterInventoryItemInput> & { id: string }): Promise<CenterInventoryItemEntity> {
    const [centerInventoryItem] = await this._context
      .update(centerInventoryItemTable)
      .set(params)
      .where(eq(centerInventoryItemTable.id, params.id))
      .returning()

    if (!centerInventoryItem) {
      throw new Error('Center inventory item not found')
    }

    return buildCenterInventoryItem(centerInventoryItem)
  }

  async listPaginatedByCenterId(params: {
    page: number
    pageSize: number
    centerId: string
  }) {
    const { page, pageSize, centerId } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const centerInventoryItems = await this.listByCenterId({ limit, offset, centerId })
    const totalCount = await this.countByCenterId(centerId)

    return { centerInventoryItems, totalCount }
  }

  async findByWarehouseInventoryItemIdAndDueDate(centerId: string, warehouseInventoryItemId: string, dueDate: string | null): Promise<CenterInventoryItemEntity | null> {
    const [centerInventoryItem] = await this._context
      .select()
      .from(centerInventoryItemTable)
      .where(
        and(
          eq(centerInventoryItemTable.centerId, centerId),
          eq(centerInventoryItemTable.warehouseInventoryItemId, warehouseInventoryItemId),
          dueDate ? eq(centerInventoryItemTable.dueDate, dueDate) : isNull(centerInventoryItemTable.dueDate)
        )
      )
      .limit(1)

    return centerInventoryItem ? buildCenterInventoryItem(centerInventoryItem) : null
  }
}
