import { dbClient, eq, sql, and, isNull, ilike, inArray } from 'database'
import { FamilyType, ItemsGroupStatus } from 'domain-clean/enums'
import { ItemsGroup as ItemsGroupEntity } from 'domain-clean/items-group/items-group.entity'

import {
  itemsGroupTable,
  ItemsGroup as ItemsGroupSchema,
  ItemsGroupInput,
  ItemsGroupUpdate,
} from '../schema'

export const buildItemsGroup = (data: ItemsGroupSchema): ItemsGroupEntity => {
  return new ItemsGroupEntity({
    ...data,
    type: data.type as FamilyType,
    status: data.status as ItemsGroupStatus,
  })
}

export class ItemsGroupRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { search?: string; status?: ItemsGroupStatus[] }) {
    const { search, status } = filters ?? {}

    return and(
      isNull(itemsGroupTable.deletedAt),
      search ? ilike(itemsGroupTable.name, `%${search}%`) : undefined,
      status?.length ? inArray(itemsGroupTable.status, status) : undefined,
    )
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      status?: ItemsGroupStatus[]
    }
  }): Promise<ItemsGroupEntity[]> {
    const { limit, offset, filters } = params

    const itemsGroups = await this._context.query.itemsGroupTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (itemsGroup, { desc }) => desc(itemsGroup.createdAt),
    })

    return itemsGroups.map(buildItemsGroup)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      status?: ItemsGroupStatus[]
    }
  }): Promise<{
    itemsGroups: ItemsGroupEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const itemsGroups = await this.list({
      limit: pageSize,
      offset,
      filters,
    })

    const totalCount = await this.count()

    return {
      itemsGroups,
      totalCount,
    }
  }

  async count(): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(itemsGroupTable)
      .where(this.buildWhereClause())

    return Number(count)
  }

  async create(data: ItemsGroupInput): Promise<ItemsGroupEntity> {
    const [itemsGroup] = await this._context.insert(itemsGroupTable).values(data).returning()

    if (!itemsGroup) {
      throw new Error('Error creating items group')
    }

    return buildItemsGroup(itemsGroup)
  }

  async update(params: ItemsGroupUpdate): Promise<ItemsGroupEntity> {
    const itemsGroup = await this._context
      .update(itemsGroupTable)
      .set(params)
      .where(eq(itemsGroupTable.id, params.id))
      .returning()

    if (!itemsGroup) {
      throw new Error('Items group not found')
    }

    return buildItemsGroup(itemsGroup[0])
  }

  async getItemsGroupStats(): Promise<{
    countFood: number
    countNonFood: number
    countCreated: number
  }> {
    const [result] = await this._context
      .select({
        countFood: sql<number>`
        SUM(CASE WHEN ${itemsGroupTable.type} = ${FamilyType.FOOD} THEN 1 ELSE 0 END)
      `,
        countNonFood: sql<number>`
        SUM(CASE WHEN ${itemsGroupTable.type} = ${FamilyType.NON_FOOD} THEN 1 ELSE 0 END)
      `,
        countCreated: sql<number>`
        SUM(CASE WHEN ${itemsGroupTable.status} = ${ItemsGroupStatus.CREATED} THEN 1 ELSE 0 END)
      `,
      })
      .from(itemsGroupTable)
      .where(isNull(itemsGroupTable.deletedAt))

    return {
      countFood: Number(result.countFood),
      countNonFood: Number(result.countNonFood),
      countCreated: Number(result.countCreated),
    }
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<ItemsGroupEntity> {
    const [deletedItemsGroup] = await this._context
      .update(itemsGroupTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(itemsGroupTable.id, id))
      .returning()

    if (!deletedItemsGroup) {
      throw new Error('Entry dispatch guide item not found')
    }

    return buildItemsGroup(deletedItemsGroup)
  }
}
