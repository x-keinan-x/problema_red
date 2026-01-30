import { dbClient, buildWarehouseInventoryItem, eq, and, sql } from 'database'
import { CenterSupplyRequestStatus } from 'domain-clean/enums'
import { OfferItem as OfferItemEntity } from 'domain-clean/offer-item/offer-item.entity'

import {
  offerItemTable,
  OfferItem,
  OfferItemInput,
  InternalSku,
  InternalSkuDetail,
  WarehouseInventoryItem,
  offerTable,
  centerOfferTable,
  centerSupplyRequestTable,
  warehouseInventoryItemTable,
} from '../schema'
import { calculatePagination } from '../utils/calculate-pagination'

type WarehouseInventoryItemWithRelations = WarehouseInventoryItem & {
  SKU?: InternalSku & {
    internalSkuDetail?: InternalSkuDetail
  }
}

type OfferItemWithRelations = OfferItem & {
  warehouseInventoryItem?: WarehouseInventoryItemWithRelations
}

export const buildOfferItem = (data: OfferItemWithRelations): OfferItemEntity => {
  return new OfferItemEntity({
    ...data,
    warehouseInventoryItem: data.warehouseInventoryItem ? buildWarehouseInventoryItem(data.warehouseInventoryItem) : null,
  })
}

export class OfferItemRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: OfferItemInput): Promise<OfferItemEntity> {
    const [offerItem] = await this._context
      .insert(offerItemTable)
      .values(data)
      .returning()

    if (!offerItem) {
      throw new Error('Error creating offer item')
    }

    return buildOfferItem(offerItem)
  }

  async findByOfferId(offerId: string): Promise<OfferItemEntity[]> {
    const offerItems = await this._context.query.offerItemTable.findMany({
      where: (item, { eq }) => eq(item.offerId, offerId),
      with: {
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

    return offerItems.map(buildOfferItem)
  }

  private buildWhereClause(filters?: {
    date?: string
    withdrawalDate?: string
    warehouseSublocationId?: string
    offerId?: string
  }) {
    const { date, withdrawalDate, warehouseSublocationId, offerId } = filters ?? {}

    return and(
      date ? sql`DATE(${offerItemTable.createdAt}) = DATE(${date})` : undefined,
      withdrawalDate ? sql`${offerItemTable.id} IN (
        SELECT oi.id
        FROM ${offerItemTable} oi
        JOIN ${offerTable} o ON oi.offer_id = o.id
        JOIN ${centerOfferTable} co ON o.id = co.offer_id
        JOIN ${centerSupplyRequestTable} csr ON co.center_supply_request_id = csr.id
        WHERE DATE(csr.withdrawal_date) = DATE(${withdrawalDate})
        AND csr.status = ${CenterSupplyRequestStatus.ACCEPTED}
      )` : undefined,
      warehouseSublocationId ? sql`${offerItemTable.id} IN (
        SELECT oi.id
        FROM ${offerItemTable} oi
        JOIN ${warehouseInventoryItemTable} wii ON oi.warehouse_inventory_item_id = wii.id
        WHERE wii.warehouse_sublocation_id = ${warehouseSublocationId}
      )` : undefined,
      offerId ? eq(offerItemTable.offerId, offerId) : undefined,
    )
  }

  async list(params: {
    filters?: {
      date?: string
      withdrawalDate?: string
      warehouseSublocationId?: string
    }
  }): Promise<OfferItemEntity[]> {
    const offerItems = await this._context.query.offerItemTable.findMany({
      where: this.buildWhereClause(params.filters),
    })

    return offerItems.map(buildOfferItem)
  }

  async count(params: {
    filters?: {
      date?: string
      withdrawalDate?: string
      warehouseSublocationId?: string
      offerId?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(offerItemTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      offerId?: string
    }
  }): Promise<{
    offerItems: OfferItemEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const { limit, offset } = calculatePagination({ page, pageSize })
    const offerId = filters?.offerId

    const offerItems = await this._context.query.offerItemTable.findMany({
      limit,
      offset,
      where: offerId ? (item, { eq }) => eq(item.offerId, offerId!) : undefined,
      orderBy: (item, { desc }) => [desc(item.createdAt)],
      with: {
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

    const totalCount = await this.count({ filters })

    return {
      offerItems: offerItems.map(buildOfferItem),
      totalCount,
    }
  }
}
