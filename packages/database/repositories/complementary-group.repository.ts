import { dbClient, eq, sql, and, isNull } from 'database'
import { ComplementaryGroup as ComplementaryGroupEntity } from 'domain-clean/complementary-group/complementary-group.entity'

import { complementaryGroupTable, ComplementaryGroup as ComplementaryGroupSchema, ComplementaryGroupInput, ComplementaryGroupUpdate, ComplementaryGroupToProduct as ComplementaryGroupToProductSchema, Product as ProductSchema } from '../schema'
import { buildComplementaryGroupToProduct } from './complementary-group-to-product.repository'

type ComplementaryGroupWithRelations = ComplementaryGroupSchema & {
  complementaryGroupToProducts?: (ComplementaryGroupToProductSchema & { product?: ProductSchema })[]
}

export const buildComplementaryGroup = (data: ComplementaryGroupWithRelations): ComplementaryGroupEntity => {
  return new ComplementaryGroupEntity({
    ...data,
    complementaryGroupToProducts: data.complementaryGroupToProducts ? data.complementaryGroupToProducts.map(buildComplementaryGroupToProduct) : [],
  })
}

export class ComplementaryGroupRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    name?: string
  }) {
    const { name } = filters ?? {}

    return and(
      isNull(complementaryGroupTable.deletedAt),
      name ? sql`lower(${complementaryGroupTable.name}) like ${`%${name.toLowerCase()}%`}` : undefined,
    )
  }

  async getById(id: string): Promise<ComplementaryGroupEntity | null> {
    const complementaryGroup = await this._context.query.complementaryGroupTable.findFirst({
      where: (complementaryGroup, { eq }) => eq(complementaryGroup.id, id),
      with: {
        complementaryGroupToProducts: { with: { product: true } }
      }
    })

    return complementaryGroup ? buildComplementaryGroup(complementaryGroup) : null
  }

  async list(params: { limit?: number, offset?: number, filters?: { name?: string } } = {}): Promise<ComplementaryGroupEntity[]> {
    const { limit, offset, filters } = params

    const complementaryGroups = await this._context.query.complementaryGroupTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (table, { asc }) => asc(table.displayId),
      with: {
        complementaryGroupToProducts: { with: { product: true } }
      }
    })

    return complementaryGroups.map(buildComplementaryGroup)
  }

  async listPaginated(params: { page: number, pageSize: number, filters?: { name?: string } }): Promise<{ groups: ComplementaryGroupEntity[], totalCount: number }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const groups = await this.list({ limit: pageSize, offset, filters })
    const totalCount = await this.count({ filters })

    return { groups, totalCount }
  }

  async count(params: { filters?: { name?: string } }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(complementaryGroupTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: ComplementaryGroupInput): Promise<ComplementaryGroupEntity> {
    const [complementaryGroup] = await this._context
      .insert(complementaryGroupTable)
      .values(data)
      .returning()

    if (!complementaryGroup) {
      throw new Error('Error in create complementary group')
    }

    return buildComplementaryGroup(complementaryGroup)
  }

  async update(params: ComplementaryGroupUpdate): Promise<ComplementaryGroupEntity | null> {
    const complementaryGroup = await this._context
      .update(complementaryGroupTable)
      .set(params)
      .where(eq(complementaryGroupTable.id, params.id))
      .returning()

    if (!complementaryGroup) {
      throw new Error('Complementary group not found')
    }

    return buildComplementaryGroup(complementaryGroup[0])
  }

  async softDelete(id: string, data: { deletedBy: string, deletedReason?: string | null }): Promise<boolean> {
    const result = await this._context
      .update(complementaryGroupTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(complementaryGroupTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}

