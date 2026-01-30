import {
  dbClient,
  eq,
  isNull,
  and,
  sql,
  buildWarehouseInventoryItem,
  ilike,
  inArray,
  buildUser,
} from 'database'
import { AdjustmentType, InventoryAdjustmentStatus } from 'domain-clean/enums'
import { InventoryAdjustment as InventoryAdjustmentEntity } from 'domain-clean/inventory-adjustment/inventory-adjustment.entity'

import {
  InventoryAdjustmentInput,
  inventoryAdjustmentTable,
  InventoryAdjustmentUpdate,
  InventoryAdjustment as InventoryAdjustmentSchema,
  WarehouseInventoryItem,
  InventoryAdjustmentReason,
  User,
} from '../schema'
import { buildInventoryAdjustmentReason } from './inventory-adjustment-reason.repository'

type InventoryAdjustmentWithRelations = InventoryAdjustmentSchema & {
  warehouseInventoryItem?: WarehouseInventoryItem
  inventoryAdjustmentReason?: InventoryAdjustmentReason
  createdByUser?: User | null
}

export const buildInventoryAdjustment = (
  data: InventoryAdjustmentWithRelations,
): InventoryAdjustmentEntity => {
  return new InventoryAdjustmentEntity({
    ...data,
    adjustmentType: data.adjustmentType as AdjustmentType,
    warehouseInventoryItem: data.warehouseInventoryItem
      ? buildWarehouseInventoryItem(data.warehouseInventoryItem)
      : null,
    inventoryAdjustmentReason: data.inventoryAdjustmentReason
      ? buildInventoryAdjustmentReason(data.inventoryAdjustmentReason)
      : null,
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
    status: data.status as InventoryAdjustmentStatus,
  })
}

export class InventoryAdjustmentRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string
    status?: InventoryAdjustmentStatus[]
    adjustmentType?: AdjustmentType
  }) {
    const { search, status, adjustmentType } = filters ?? {}

    return and(
      isNull(inventoryAdjustmentTable.deletedAt),
      search ? ilike(inventoryAdjustmentTable.createdBy, `%${search}%`) : undefined,
      status?.length ? inArray(inventoryAdjustmentTable.status, status) : undefined,
      adjustmentType ? eq(inventoryAdjustmentTable.adjustmentType, adjustmentType) : undefined,
    )
  }

  async create(data: InventoryAdjustmentInput): Promise<InventoryAdjustmentEntity> {
    const [inventoryAdjustment] = await this._context
      .insert(inventoryAdjustmentTable)
      .values(data)
      .returning()

    if (!inventoryAdjustment) {
      throw new Error('Error creating inventory adjustment')
    }

    return buildInventoryAdjustment(inventoryAdjustment)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      status?: InventoryAdjustmentStatus[]
      adjustmentType?: AdjustmentType
    }
    includeRelations?: {
      warehouseInventoryItem?: boolean
      inventoryAdjustmentReason?: boolean
      createdByUser?: boolean
    }
  }): Promise<InventoryAdjustmentEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const inventoryAdjustments = await this._context.query.inventoryAdjustmentTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      with: {
        warehouseInventoryItem: includeRelations?.warehouseInventoryItem
          ? {
              with: {
                entryDispatchGuideItem: true,
                SKU: { with: { internalSkuDetail: true } },
              },
            }
          : undefined,
        inventoryAdjustmentReason: includeRelations?.inventoryAdjustmentReason ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
      orderBy: (guide, { desc }) => [desc(guide.createdAt)],
    })

    return inventoryAdjustments.map(buildInventoryAdjustment)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      status?: InventoryAdjustmentStatus[]
      adjustmentType?: AdjustmentType
    }
    includeRelations?: {
      warehouseInventoryItem?: boolean
      inventoryAdjustmentReason?: boolean
      createdByUser?: boolean
    }
  }): Promise<{
    inventoryAdjustments: InventoryAdjustmentEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const inventoryAdjustments = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count()

    return {
      inventoryAdjustments,
      totalCount,
    }
  }

  async count(): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(inventoryAdjustmentTable)
      .where(this.buildWhereClause())

    return Number(count)
  }

  async update(data: InventoryAdjustmentUpdate): Promise<InventoryAdjustmentEntity> {
    const [updatedInventoryAdjustment] = await this._context
      .update(inventoryAdjustmentTable)
      .set(data)
      .where(eq(inventoryAdjustmentTable.id, data.id))
      .returning()

    if (!updatedInventoryAdjustment) {
      throw new Error('Inventory adjustment not found')
    }

    return buildInventoryAdjustment(updatedInventoryAdjustment)
  }

  async updateStatusByGroupId(
    groupId: string,
    status: InventoryAdjustmentStatus,
    rejectedReason?: string,
  ): Promise<string[]> {
    const adjustments = await this._context
      .update(inventoryAdjustmentTable)
      .set({ status, rejectedReason })
      .where(eq(inventoryAdjustmentTable.inventoryAdjustmentGroupId, groupId))
      .returning({
        warehouseInventoryItemId: inventoryAdjustmentTable.warehouseInventoryItemId,
      })

    return adjustments.map((a) => a.warehouseInventoryItemId)
  }

  async findByGroupId(groupId: string): Promise<InventoryAdjustmentEntity[]> {
    const rows = await this._context.query.inventoryAdjustmentTable.findMany({
      where: (tbl, { eq }) => eq(tbl.inventoryAdjustmentGroupId, groupId),
      with: { warehouseInventoryItem: true },
    })

    return rows.map(buildInventoryAdjustment)
  }

  async createMany(inputs: InventoryAdjustmentInput[]): Promise<InventoryAdjustmentEntity[]> {
    if (inputs.length === 0) return []

    const rows = await this._context.insert(inventoryAdjustmentTable).values(inputs).returning()

    return rows.map(buildInventoryAdjustment)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<InventoryAdjustmentEntity> {
    const [deletedInventoryAdjustment] = await this._context
      .update(inventoryAdjustmentTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(inventoryAdjustmentTable.id, id))
      .returning()

    if (!deletedInventoryAdjustment) {
      throw new Error('Inventory adjustment not found')
    }

    return buildInventoryAdjustment(deletedInventoryAdjustment)
  }
}
