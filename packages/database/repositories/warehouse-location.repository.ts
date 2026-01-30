import { dbClient, and, sql, eq, inArray, or, ilike, buildWarehouseSublocation } from 'database'
import { CenterSupplyRequestStatus } from 'domain-clean/enums'
import { WarehouseLocation as WarehouseLocationEntity } from 'domain-clean/warehouse-location/warehouse-location.entity'

import { 
  warehouseLocationTable, 
  WarehouseLocation, 
  WarehouseLocationInput, 
  WarehouseSublocation,
  warehouseSublocationTable,
  warehouseInventoryItemTable,
  offerItemTable,
  offerTable,
  centerOfferTable,
  centerSupplyRequestTable
} from '../schema'
import { calculatePagination } from '../utils'

type WarehouseLocationWithRelations = WarehouseLocation & {
  warehouseSublocations?: WarehouseSublocation[]
}

export const buildWarehouseLocation = (data: WarehouseLocationWithRelations): WarehouseLocationEntity => {
  return new WarehouseLocationEntity({
    ...data,
    warehouseSublocations: data.warehouseSublocations ? data.warehouseSublocations.map(buildWarehouseSublocation) : null,
  })
}

export class WarehouseLocationRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: WarehouseLocationInput) {
    const warehouseLocation = await this._context.insert(warehouseLocationTable).values(data).returning()

    if (!warehouseLocation.length) {
      throw new Error('Error in create warehouse location')
    }

    return buildWarehouseLocation(warehouseLocation[0])
  }

  async update(params: Partial<WarehouseLocationInput> & { id: string }) {
    const { id, ...data } = params

    const warehouseLocation = await this._context
      .update(warehouseLocationTable)
      .set(data)
      .where(eq(warehouseLocationTable.id, id))
      .returning()

    if (!warehouseLocation.length) {
      throw new Error('Error in update warehouse location')
    }

    return buildWarehouseLocation(warehouseLocation[0])
  }

  private buildWhereClause(filters?: {
    search?: string
    isActive?: boolean[]
  }) {
    const { search, isActive } = filters ?? {}

    return and(
      search
        ? or(
            ilike(warehouseLocationTable.name, `%${search}%`),
            ilike(warehouseLocationTable.abbreviation, `%${search}%`),
          )
        : undefined,
      isActive !== undefined ? inArray(warehouseLocationTable.isActive, isActive) : undefined,
    )
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      isActive?: boolean[]
    }
  }): Promise<WarehouseLocationEntity[]> {
    const { limit, offset, filters } = params
    const warehouseLocations = await this._context.query.warehouseLocationTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      with: {
        warehouseSublocations: true,
      },
      orderBy: (location, { asc }) => asc(location.createdAt),
    })

    return warehouseLocations.map(buildWarehouseLocation)
  }

  async count(params: {
    filters?: {
      search?: string
      isActive?: boolean[]
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(warehouseLocationTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      isActive?: boolean[]
      withdrawalDate?: string
    }
  }): Promise<{
    warehouseLocations: Array<{ location: WarehouseLocationEntity; sublocationsCount: number; inventoryItemsCount: number }>
    totalCount: number
  }> {
    const { filters, page, pageSize } = params
    const { limit, offset } = calculatePagination({ page, pageSize })
    const { withdrawalDate } = filters ?? {}

    const whereClause = this.buildWhereClause(filters)

    const sublocationsCountSubquery = sql<number>`(
      SELECT COUNT(*)::int
      FROM ${warehouseSublocationTable}
      WHERE ${warehouseSublocationTable.warehouseLocationId} = warehouse_locations.id
    )`

    let inventoryItemsCountSubquery
    if (withdrawalDate) {
      inventoryItemsCountSubquery = sql<number>`(
        SELECT COUNT(DISTINCT oi.id)::int
        FROM ${warehouseSublocationTable} ws
        JOIN ${warehouseInventoryItemTable} wii ON wii.warehouse_sublocation_id = ws.id
        JOIN ${offerItemTable} oi ON oi.warehouse_inventory_item_id = wii.id
        JOIN ${offerTable} o ON o.id = oi.offer_id
        JOIN ${centerOfferTable} co ON co.offer_id = o.id
        JOIN ${centerSupplyRequestTable} csr ON csr.id = co.center_supply_request_id
        WHERE ws.warehouse_location_id = warehouse_locations.id
        AND DATE(csr.withdrawal_date) = DATE(${withdrawalDate})
        AND csr.status = ${CenterSupplyRequestStatus.ACCEPTED}
      )`
    } else {
      inventoryItemsCountSubquery = sql<number>`(
        SELECT COUNT(*)::int
        FROM ${warehouseSublocationTable} ws
        JOIN ${warehouseInventoryItemTable} wii ON wii.warehouse_sublocation_id = ws.id
        WHERE ws.warehouse_location_id = warehouse_locations.id
        AND wii.available_quantity > 0
        AND wii.due_date > CURRENT_DATE
      )`
    }

    const results = await this._context
      .select({
        location: warehouseLocationTable,
        sublocationsCount: sublocationsCountSubquery,
        inventoryItemsCount: inventoryItemsCountSubquery,
      })
      .from(warehouseLocationTable)
      .where(whereClause)
      .orderBy(warehouseLocationTable.createdAt)
      .limit(limit)
      .offset(offset)

    const locations = await this.list({ limit, offset, filters })
    const locationsMap = new Map(locations.map(loc => [loc.id, loc]))

    const warehouseLocations = results.map(row => ({
      location: locationsMap.get(row.location.id) ?? buildWarehouseLocation(row.location),
      sublocationsCount: row.sublocationsCount,
      inventoryItemsCount: row.inventoryItemsCount
    }))

    const totalCount = await this.count({ filters })

    return { warehouseLocations, totalCount }
  }

  async getById(id: string): Promise<WarehouseLocationEntity | null> {
    const warehouseLocation = await this._context.query.warehouseLocationTable.findFirst({
      where: (location, { eq }) => eq(location.id, id),
      with: {
        warehouseSublocations: {
          with: {
            warehouseInventoryItems: true,
          },
        },
      }
    })

    return warehouseLocation ? buildWarehouseLocation(warehouseLocation) : null
  }
}
