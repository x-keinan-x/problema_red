import {
  dbClient,
  eq,
  isNull,
  and,
  ilike,
  sql,
  buildInventoryAdjustment,
  buildUser,
  inArray,
} from 'database'
import { AdjustmentType, InventoryAdjustmentStatus } from 'domain-clean/enums'
import { InventoryAdjustmentGroup as InventoryAdjustmentGroupEntity } from 'domain-clean/inventory-adjustment-group/inventory-adjustment-group.entity'

import { InventoryAdjustment, User } from '../schema'
import {
  InventoryAdjustmentGroupInput,
  inventoryAdjustmentGroupTable,
  InventoryAdjustmentGroupUpdate,
  type InventoryAdjustmentGroup,
} from '../schema/inventory-adjustment-group'

type InventoryAdjustmentGroupWithRelations = InventoryAdjustmentGroup & {
  inventoryAdjustments?: InventoryAdjustment[] | null
  createdByUser?: User | null
}

export const buildInventoryAdjustmentGroup = (
  data: InventoryAdjustmentGroupWithRelations,
): InventoryAdjustmentGroupEntity => {
  return new InventoryAdjustmentGroupEntity({
    ...data,
    status: data.status as InventoryAdjustmentStatus,
    adjustmentType: data.adjustmentType as AdjustmentType,
    inventoryAdjustments: data.inventoryAdjustments
      ? data.inventoryAdjustments.map(buildInventoryAdjustment)
      : [],
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
  })
}

export class InventoryAdjustmentGroupRepository {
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
      isNull(inventoryAdjustmentGroupTable.deletedAt),
      search ? ilike(inventoryAdjustmentGroupTable.createdBy, `%${search}%`) : undefined,
      status?.length ? inArray(inventoryAdjustmentGroupTable.status, status) : undefined,
      adjustmentType ? eq(inventoryAdjustmentGroupTable.adjustmentType, adjustmentType) : undefined,
    )
  }

  async create(data: InventoryAdjustmentGroupInput): Promise<InventoryAdjustmentGroupEntity> {
    const [inventoryAdjustmentGroup] = await this._context
      .insert(inventoryAdjustmentGroupTable)
      .values(data)
      .returning()

    if (!inventoryAdjustmentGroup) {
      throw new Error('Error creating inventory adjustment group')
    }

    return buildInventoryAdjustmentGroup(inventoryAdjustmentGroup)
  }

  async getById(
    id: string,
    includeRelations?: {
      inventoryAdjustments?: boolean
    },
  ): Promise<InventoryAdjustmentGroupEntity | null> {
    const inventoryAdjustmentGroup =
      await this._context.query.inventoryAdjustmentGroupTable.findFirst({
        where: (group, { and, eq, isNull }) => and(eq(group.id, id), isNull(group.deletedAt)),
        with: {
          inventoryAdjustments: includeRelations?.inventoryAdjustments
            ? {
                with: { warehouseInventoryItem: true, inventoryAdjustmentReason: true },
              }
            : undefined,
        },
      })

    return inventoryAdjustmentGroup ? buildInventoryAdjustmentGroup(inventoryAdjustmentGroup) : null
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
      inventoryAdjustments?: boolean
      createdByUser?: boolean
    }
  }): Promise<InventoryAdjustmentGroupEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const inventoryAdjustmentGroups =
      await this._context.query.inventoryAdjustmentGroupTable.findMany({
        limit,
        offset,
        where: this.buildWhereClause(filters),
        orderBy: (group, { desc }) => [desc(group.createdAt)],
        with: {
          inventoryAdjustments: includeRelations?.inventoryAdjustments ? true : undefined,
          createdByUser: includeRelations?.createdByUser ? true : undefined,
        },
      })

    return inventoryAdjustmentGroups.map(buildInventoryAdjustmentGroup)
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
      inventoryAdjustments?: boolean
      createdByUser?: boolean
    }
  }): Promise<{
    inventoryAdjustmentGroups: InventoryAdjustmentGroupEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const inventoryAdjustmentGroups = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count({ filters })

    return {
      inventoryAdjustmentGroups,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      search?: string
      status?: InventoryAdjustmentStatus[]
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(inventoryAdjustmentGroupTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async update(params: InventoryAdjustmentGroupUpdate): Promise<InventoryAdjustmentGroupEntity> {
    const [inventoryAdjustmentGroup] = await this._context
      .update(inventoryAdjustmentGroupTable)
      .set(params)
      .where(eq(inventoryAdjustmentGroupTable.id, params.id))
      .returning()

    if (!inventoryAdjustmentGroup) {
      throw new Error('Inventory adjustment group not found')
    }

    return buildInventoryAdjustmentGroup(inventoryAdjustmentGroup)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string,
  ): Promise<InventoryAdjustmentGroupEntity> {
    const [deletedInventoryAdjustmentGroup] = await this._context
      .update(inventoryAdjustmentGroupTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(inventoryAdjustmentGroupTable.id, id))
      .returning()

    if (!deletedInventoryAdjustmentGroup) {
      throw new Error('Inventory adjustment group not found')
    }

    return buildInventoryAdjustmentGroup(deletedInventoryAdjustmentGroup)
  }
}
