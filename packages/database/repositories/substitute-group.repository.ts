import { dbClient, eq, sql, and, isNull } from 'database'
import { SubstituteGroup as SubstituteGroupEntity } from 'domain-clean/substitute-group/substitute-group.entity'

import { substituteGroupTable, SubstituteGroup as SubstituteGroupSchema, SubstituteGroupInput, SubstituteGroupUpdate, SubstituteGroupToProduct as SubstituteGroupToProductSchema, Product as ProductSchema } from '../schema'
import { buildSubstituteGroupToProduct } from './substitute-group-to-product.repository'

type SubstituteGroupWithRelations = SubstituteGroupSchema & {
  substituteGroupToProducts?: (SubstituteGroupToProductSchema & { product?: ProductSchema })[]
}

export const buildSubstituteGroup = (data: SubstituteGroupWithRelations): SubstituteGroupEntity => {
  return new SubstituteGroupEntity({
    ...data,
    substituteGroupToProducts: data.substituteGroupToProducts ? data.substituteGroupToProducts.map(buildSubstituteGroupToProduct) : [],
  })
}

export class SubstituteGroupRepository {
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
      isNull(substituteGroupTable.deletedAt),
      name ? sql`lower(${substituteGroupTable.name}) like ${`%${name.toLowerCase()}%`}` : undefined,
    )
  }

  async getById(id: string): Promise<SubstituteGroupEntity | null> {
    const substituteGroup = await this._context.query.substituteGroupTable.findFirst({
      where: (substituteGroup, { eq }) => eq(substituteGroup.id, id),
      with: {
        substituteGroupToProducts: {
          with: {
            product: true,
          }
        }
      }
    })

    return substituteGroup ? buildSubstituteGroup(substituteGroup) : null
  }

  async list(params: { limit?: number, offset?: number, filters?: { name?: string } } = {}): Promise<SubstituteGroupEntity[]> {
    const { limit, offset, filters } = params

    const substituteGroups = await this._context.query.substituteGroupTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (table, { asc }) => asc(table.displayId),
      with: {
        substituteGroupToProducts: {
          with: { product: true }
        }
      }
    })

    return substituteGroups.map(buildSubstituteGroup)
  }

  async listPaginated(params: { page: number, pageSize: number, filters?: { name?: string } }): Promise<{ groups: SubstituteGroupEntity[], totalCount: number }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const groups = await this.list({ limit: pageSize, offset, filters })
    const totalCount = await this.count({ filters })

    return { groups, totalCount }
  }

  async count(params: { filters?: { name?: string } }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(substituteGroupTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: Omit<SubstituteGroupInput, 'id' | 'createdAt' | 'updatedAt' | 'displayId'>): Promise<SubstituteGroupEntity> {
    const [substituteGroup] = await this._context
      .insert(substituteGroupTable)
      .values(data)
      .returning()

    if (!substituteGroup) {
      throw new Error('Error in create substitute group')
    }

    return buildSubstituteGroup(substituteGroup)
  }

  async update(params: SubstituteGroupUpdate): Promise<SubstituteGroupEntity | null> {
    const substituteGroup = await this._context
      .update(substituteGroupTable)
      .set(params)
      .where(eq(substituteGroupTable.id, params.id))
      .returning()

    if (!substituteGroup) {
      throw new Error('Substitute group not found')
    }

    return buildSubstituteGroup(substituteGroup[0])
  }

  async softDelete(id: string, data: { deletedBy: string, deletedReason?: string | null }): Promise<boolean> {
    const result = await this._context
      .update(substituteGroupTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(substituteGroupTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}

