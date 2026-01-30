import {
  dbClient,
  eq,
  and,
  isNull,
  inArray,
  buildInternalSku,
  buildEntryDispatchGuideItem,
  sql,
  lte,
  gte,
  gt,
  or,
  buildWarehouseSublocation,
} from 'database'
import { dateStringToEndOfDayIso } from 'dates'
import { DistributionChannel, FamilyType, WarehouseInventoryItemStatus } from 'domain-clean/enums'
import { WarehouseInventoryItem as WarehouseInventoryItemEntity } from 'domain-clean/warehouse-inventory-item/warehouse-inventory-item.entity'
import { notInArray } from 'drizzle-orm'

import {
  warehouseInventoryItemTable,
  WarehouseInventoryItem,
  WarehouseInventoryItemInput,
  EntryDispatchGuideItem,
  offerorTable,
  Offeror,
  EntryDispatchGuide,
  internalSkuTable,
  productTable,
  familyTable,
  internalSkuDetailTable,
} from '../schema'
import { type InternalSku } from '../schema/internal-sku'
import { WarehouseSublocation } from '../schema/warehouse-sublocation'
import { calculatePagination } from '../utils'

type WarehouseInventoryItemWithRelations = WarehouseInventoryItem & {
  SKU?: InternalSku | null
  entryDispatchGuideItem?:
    | (EntryDispatchGuideItem & {
        entryDispatchGuide?: EntryDispatchGuide & {
          offeror?: Offeror
        }
      })
    | null
  warehouseSublocation?: WarehouseSublocation | null
}

export const buildWarehouseInventoryItem = (
  data: WarehouseInventoryItemWithRelations,
): WarehouseInventoryItemEntity => {
  return new WarehouseInventoryItemEntity({
    ...data,
    exitChannel: data.exitChannel as DistributionChannel,
    SKU: data.SKU ? buildInternalSku(data.SKU) : null,
    entryDispatchGuideItem: data.entryDispatchGuideItem
      ? buildEntryDispatchGuideItem(data.entryDispatchGuideItem)
      : null,
    warehouseSublocation: data.warehouseSublocation
      ? buildWarehouseSublocation(data.warehouseSublocation)
      : null,
    status: data.status as WarehouseInventoryItemStatus,
  })
}

export class WarehouseInventoryItemRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: WarehouseInventoryItemInput): Promise<WarehouseInventoryItemEntity> {
    const [warehouseInventoryItem] = await this._context
      .insert(warehouseInventoryItemTable)
      .values(data)
      .returning()

    if (!warehouseInventoryItem) {
      throw new Error('Error creating warehouse inventory item')
    }

    return buildWarehouseInventoryItem(warehouseInventoryItem)
  }

  async update(
    params: Partial<WarehouseInventoryItemInput> & { id: string },
  ): Promise<WarehouseInventoryItemEntity> {
    const [warehouseInventoryItem] = await this._context
      .update(warehouseInventoryItemTable)
      .set(params)
      .where(eq(warehouseInventoryItemTable.id, params.id))
      .returning()

    if (!warehouseInventoryItem) {
      throw new Error('Warehouse inventory item not found')
    }

    return buildWarehouseInventoryItem(warehouseInventoryItem)
  }

  async updateManyByEntryDispatchGuideItemIds(
    entryDispatchGuideItemIds: string[],
    data: Partial<WarehouseInventoryItemInput>,
  ): Promise<WarehouseInventoryItemEntity[]> {
    if (!entryDispatchGuideItemIds || entryDispatchGuideItemIds.length === 0) {
      return []
    }

    const warehouseInventoryItems = await this._context
      .update(warehouseInventoryItemTable)
      .set(data)
      .where(
        inArray(warehouseInventoryItemTable.entryDispatchGuideItemId, entryDispatchGuideItemIds),
      )
      .returning()

    return warehouseInventoryItems.map(buildWarehouseInventoryItem)
  }

  async updateManyByIds(
    ids: string[],
    data: Partial<WarehouseInventoryItemInput>,
  ): Promise<WarehouseInventoryItemEntity[]> {
    if (ids.length === 0) return []

    const rows = await this._context
      .update(warehouseInventoryItemTable)
      .set(data)
      .where(inArray(warehouseInventoryItemTable.id, ids))
      .returning()

    return rows.map(buildWarehouseInventoryItem)
  }

  async updateMany(
    ids: string[],
    data: Partial<WarehouseInventoryItemInput>,
  ): Promise<WarehouseInventoryItemEntity[]> {
    if (!ids || ids.length === 0) {
      return []
    }

    const warehouseInventoryItems = await this._context
      .update(warehouseInventoryItemTable)
      .set(data)
      .where(inArray(warehouseInventoryItemTable.id, ids))
      .returning()

    return warehouseInventoryItems.map(buildWarehouseInventoryItem)
  }

  async activateMany(ids: string[]): Promise<WarehouseInventoryItemEntity[]> {
    return this.updateManyByIds(ids, {
      status: WarehouseInventoryItemStatus.ACTIVE,
    })
  }

  async findBySkuAndDueDate(
    skuId: string,
    dueDate: string | null,
  ): Promise<WarehouseInventoryItemEntity | null> {
    const [warehouseInventoryItem] = await this._context
      .select()
      .from(warehouseInventoryItemTable)
      .where(
        and(
          eq(warehouseInventoryItemTable.SKUId, skuId),
          dueDate
            ? eq(warehouseInventoryItemTable.dueDate, dueDate)
            : isNull(warehouseInventoryItemTable.dueDate),
        ),
      )
      .limit(1)

    return warehouseInventoryItem ? buildWarehouseInventoryItem(warehouseInventoryItem) : null
  }

  async getInventoryStats() {
    const [result] = await this._context
      .select({
        totalProducts: sql<number>`COUNT(${warehouseInventoryItemTable.id})`,
      })
      .from(warehouseInventoryItemTable)
      .where(
        and(
          gt(warehouseInventoryItemTable.dueDate, new Date().toISOString()),
          gt(warehouseInventoryItemTable.availableQuantity, 0),
        ),
      )

    const today = new Date().toISOString().split('T')[0]

    return {
      totalProducts: Number(result.totalProducts),
      todayWastedProducts: await this.count({
        filters: {
          dueDate: today,
          withStock: [true],
        },
      }),
      expiredProducts: await this.count({ filters: { withStock: [false] } }),
    }
  }

  private buildStockFilter(normalizedWithStock: boolean[], today: string) {
    if (normalizedWithStock.length !== 1) {
      return undefined
    }

    const hasStock = normalizedWithStock[0]
    const MIN_AVAILABLE_QUANTITY = 0

    if (hasStock) {
      return and(
        gt(warehouseInventoryItemTable.availableQuantity, MIN_AVAILABLE_QUANTITY),
        gt(warehouseInventoryItemTable.dueDate, today),
      )
    }

    return or(
      lte(warehouseInventoryItemTable.availableQuantity, MIN_AVAILABLE_QUANTITY),
      lte(warehouseInventoryItemTable.dueDate, today),
      isNull(warehouseInventoryItemTable.dueDate),
    )
  }

  private buildFamilyTypesFilter(familyTypes: FamilyType[]) {
    const hasFood = familyTypes.some((type) => type === FamilyType.FOOD)
    const hasNonFood = familyTypes.some((type) => type === FamilyType.NON_FOOD)

    if (hasFood && hasNonFood) {
      return undefined
    }

    return sql`EXISTS (
      SELECT 1
      FROM ${internalSkuTable} isk
      JOIN ${productTable} p ON isk.product_id = p.id
      JOIN ${familyTable} f ON p.family_id = f.id
      WHERE isk.id = ${warehouseInventoryItemTable.SKUId}
        AND f.is_food = ${hasFood}
    )`
  }

  private buildSearchFilter(searchTerm: string) {
    return sql`EXISTS (
      SELECT 1
      FROM ${internalSkuTable} isk
      JOIN ${productTable} p ON isk.product_id = p.id
      LEFT JOIN ${internalSkuDetailTable} isd ON isk.id = isd.internal_sku_id
      WHERE isk.id = ${warehouseInventoryItemTable.SKUId}
        AND (
          LOWER(p.name) LIKE LOWER(${`%${searchTerm}%`})
          OR LOWER(isk.code) LIKE LOWER(${`%${searchTerm}%`})
          OR LOWER(isd.gloss) LIKE LOWER(${`%${searchTerm}%`})
        )
    )`
  }

  private buildWhereClause(filters?: {
    search?: string
    channels?: DistributionChannel[]
    withStock?: boolean[]
    from?: string
    until?: string
    familyTypes?: FamilyType[]
    dueDate?: string
    warehouseSublocationId?: string
    warehouseInventoryItemIds?: string[]
    warehouseSublocationIds?: string[]
    excludeIds?: string[]
  }) {
    const {
      from,
      until,
      dueDate,
      withStock,
      familyTypes,
      channels,
      search,
      warehouseSublocationId,
      warehouseInventoryItemIds,
      warehouseSublocationIds,
      excludeIds,
    } = filters ?? {}

    const today = new Date().toISOString().split('T')[0]
    const normalizedWithStock = withStock && withStock.length > 0 ? withStock : [true]
    const stockFilter = this.buildStockFilter(normalizedWithStock, today)

    const familyTypesFilter =
      familyTypes && familyTypes.length > 0 ? this.buildFamilyTypesFilter(familyTypes) : undefined

    const searchFilter = search ? this.buildSearchFilter(search) : undefined

    return and(
      from ? gte(warehouseInventoryItemTable.dueDate, from) : undefined,
      until ? lte(warehouseInventoryItemTable.dueDate, dateStringToEndOfDayIso(until)) : undefined,
      dueDate ? sql`DATE(${warehouseInventoryItemTable.dueDate}) = DATE(${dueDate})` : undefined,
      stockFilter,
      familyTypesFilter,
      searchFilter,
      channels ? inArray(warehouseInventoryItemTable.exitChannel, channels) : undefined,
      warehouseSublocationId
        ? eq(warehouseInventoryItemTable.warehouseSublocationId, warehouseSublocationId)
        : undefined,
      warehouseSublocationIds && warehouseSublocationIds.length > 0
        ? inArray(warehouseInventoryItemTable.warehouseSublocationId, warehouseSublocationIds)
        : undefined,
      warehouseSublocationId
        ? eq(warehouseInventoryItemTable.warehouseSublocationId, warehouseSublocationId)
        : undefined,
      warehouseInventoryItemIds
        ? inArray(warehouseInventoryItemTable.id, warehouseInventoryItemIds)
        : undefined,
      warehouseSublocationIds && warehouseSublocationIds.length > 0
        ? inArray(warehouseInventoryItemTable.warehouseSublocationId, warehouseSublocationIds)
        : undefined,
      excludeIds && excludeIds.length > 0
        ? notInArray(warehouseInventoryItemTable.id, excludeIds)
        : undefined,
    )
  }

  private async loadOfferorsForItems(items: WarehouseInventoryItemWithRelations[]) {
    const offerorIds = new Set<string>()

    for (const item of items) {
      const offerorId = item.entryDispatchGuideItem?.entryDispatchGuide?.offerorId
      if (offerorId) {
        offerorIds.add(offerorId)
      }
    }

    if (offerorIds.size === 0) return

    const offerors = await this._context
      .select()
      .from(offerorTable)
      .where(inArray(offerorTable.id, Array.from(offerorIds)))

    const offerorsMap = new Map<string, Offeror>(offerors.map((o) => [o.id, o]))

    for (const item of items) {
      const guide = item.entryDispatchGuideItem?.entryDispatchGuide
      if (guide?.offerorId) {
        guide.offeror = offerorsMap.get(guide.offerorId)
      }
    }
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      channels?: DistributionChannel[]
      withStock?: boolean[]
      from?: string
      until?: string
      familyTypes?: FamilyType[]
      warehouseSublocationId?: string
      warehouseInventoryItemIds?: string[]
      warehouseSublocationIds?: string[]
      excludeIds?: string[]
    }
    includeRelations?: {
      SKU?: boolean
      entryDispatchGuideItem?: boolean
      warehouseSublocation?: boolean
    }
  }): Promise<WarehouseInventoryItemEntity[]> {
    const {
      limit,
      offset,
      filters,
      includeRelations = { SKU: true, entryDispatchGuideItem: true },
    } = params

    const warehouseInventoryItems = await this._context.query.warehouseInventoryItemTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (wi) => [sql`${wi.dueDate} ASC NULLS LAST`],
      with: {
        SKU: includeRelations?.SKU
          ? {
              with: {
                product: true,
                internalSkuDetail: true,
              },
            }
          : undefined,
        entryDispatchGuideItem: includeRelations?.entryDispatchGuideItem
          ? {
              with: {
                internalSku: true,
                itemsGroup: true,
                packaging: true,
                entryDispatchGuide: true,
              },
            }
          : undefined,
        warehouseSublocation: includeRelations?.warehouseSublocation || undefined,
      },
    })

    if (includeRelations?.entryDispatchGuideItem) {
      await this.loadOfferorsForItems(warehouseInventoryItems)
    }

    return warehouseInventoryItems.map(buildWarehouseInventoryItem)
  }

  async count(params: {
    filters?: {
      search?: string
      channels?: DistributionChannel[]
      from?: string
      until?: string
      familyTypes?: FamilyType[]
      dueDate?: string
      withStock?: boolean[]
      warehouseSublocationId?: string
      warehouseSublocationIds?: string[]
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(warehouseInventoryItemTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async createMany(inputs: WarehouseInventoryItemInput[]): Promise<WarehouseInventoryItemEntity[]> {
    if (inputs.length === 0) return []

    const rows = await this._context.insert(warehouseInventoryItemTable).values(inputs).returning()

    return rows.map(buildWarehouseInventoryItem)
  }

  async adjustAvailableQuantity(
    id: string,
    difference: number,
  ): Promise<WarehouseInventoryItemEntity> {
    const [row] = await this._context
      .update(warehouseInventoryItemTable)
      .set({
        quantity: sql`${warehouseInventoryItemTable.quantity} + ${difference}`,
        availableQuantity: sql`${warehouseInventoryItemTable.availableQuantity} + ${difference}`,
      })
      .where(eq(warehouseInventoryItemTable.id, id))
      .returning()

    return buildWarehouseInventoryItem(row)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      channels?: DistributionChannel[]
      from?: string
      until?: string
      familyTypes?: FamilyType[]
      withStock?: boolean[]
      warehouseSublocationIds?: string[]
      excludeIds?: string[]
    }
    includeRelations?: {
      SKU?: boolean
      entryDispatchGuideItem?: boolean
      warehouseSublocation?: boolean
    }
  }): Promise<{
    warehouseInventoryItems: WarehouseInventoryItemEntity[]
    totalCount: number
  }> {
    const { filters, page, pageSize, includeRelations } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const warehouseInventoryItems = await this.list({ limit, offset, filters, includeRelations })
    const totalCount = await this.count({ filters })

    return { warehouseInventoryItems, totalCount }
  }

  async findByDueDateRange(params: {
    from: string
    until: string
    includeRelations?: {
      SKU?: boolean
      entryDispatchGuideItem?: boolean
    }
  }): Promise<WarehouseInventoryItemEntity[]> {
    const { from, until, includeRelations } = params

    const rows = await this._context.query.warehouseInventoryItemTable.findMany({
      where: and(
        gte(warehouseInventoryItemTable.dueDate, from),
        lte(warehouseInventoryItemTable.dueDate, until),
        gt(warehouseInventoryItemTable.availableQuantity, 0),
      ),
      orderBy: (wi) => [sql`${wi.dueDate} ASC`],
      with: {
        SKU: includeRelations?.SKU
          ? {
              with: {
                product: true,
                internalSkuDetail: true,
              },
            }
          : undefined,
        entryDispatchGuideItem: includeRelations?.entryDispatchGuideItem
          ? {
              with: {
                entryDispatchGuide: true,
                internalSku: true,
                packaging: true,
                itemsGroup: true,
              },
            }
          : undefined,
      },
    })

    if (includeRelations?.entryDispatchGuideItem) {
      await this.loadOfferorsForItems(rows)
    }

    return rows.map(buildWarehouseInventoryItem)
  }
}
