import { dbClient, buildWarehouseLocation, and, sql, eq, buildWarehouseInventoryItem } from 'database'
import { WarehouseSublocation as WarehouseSublocationEntity } from 'domain-clean/warehouse-sublocation/warehouse-sublocation.entity'

import { warehouseSublocationTable, WarehouseSublocation, WarehouseSublocationInput, WarehouseLocation, WarehouseInventoryItem } from '../schema'
import { calculatePagination } from '../utils'

type WarehouseSublocationWithRelations = WarehouseSublocation & {
  warehouseLocation?: WarehouseLocation
  warehouseInventoryItems?: WarehouseInventoryItem[]
}

export const buildWarehouseSublocation = (data: WarehouseSublocationWithRelations): WarehouseSublocationEntity => {
  return new WarehouseSublocationEntity({
    ...data,
    warehouseLocation: data.warehouseLocation ? buildWarehouseLocation(data.warehouseLocation) : null,
    warehouseInventoryItems: data.warehouseInventoryItems ? data.warehouseInventoryItems.map(buildWarehouseInventoryItem) : null,
  })
}

export class WarehouseSublocationRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: WarehouseSublocationInput) {
    const warehouseSublocation = await this._context.insert(warehouseSublocationTable).values(data).returning()

    if (!warehouseSublocation.length) {
      throw new Error('Error in create warehouse sublocation')
    }

    return buildWarehouseSublocation(warehouseSublocation[0])
  }

  async update(params: Partial<WarehouseSublocationInput> & { id: string }) {
    const { id, ...data } = params

    const warehouseSublocation = await this._context
      .update(warehouseSublocationTable)
      .set(data)
      .where(eq(warehouseSublocationTable.id, id))
      .returning()

    if (!warehouseSublocation.length) {
      throw new Error('Error in update warehouse sublocation')
    }

    return buildWarehouseSublocation(warehouseSublocation[0])
  }

  private buildWhereClause(filters?: {
    locationId?: string
  }) {
    const { locationId } = filters ?? {}

    return and(
      locationId ? eq(warehouseSublocationTable.warehouseLocationId, locationId) : undefined,
    )
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      locationId?: string
    }
  }): Promise<WarehouseSublocationEntity[]> {
    const { limit, offset, filters } = params

    const warehouseSublocations = await this._context.query.warehouseSublocationTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (sublocation, { asc }) => asc(sublocation.createdAt),
    })

    return warehouseSublocations.map(buildWarehouseSublocation)
  }

  async count(params: {
    filters?: {
      locationId?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(warehouseSublocationTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      locationId?: string
    }
  }): Promise<{
    warehouseSublocations: WarehouseSublocationEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const warehouseSublocations = await this.list({ limit, offset, filters })
    const totalCount = await this.count({ filters })

    return { warehouseSublocations, totalCount }
  }
}
