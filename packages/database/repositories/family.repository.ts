import { dbClient, eq, sql, and, isNull, inArray } from 'database'
import { FamilyType, AssignmentModel, Gender } from 'domain-clean/enums'
import { Family as FamilyEntity } from 'domain-clean/family/family.entity'

import { familyTable, Family as FamilySchema, FamilyInput, FamilyUpdate, Product } from '../schema'
import { buildProduct } from './product.repository'

type FamilyWithRelationsData = FamilySchema & {
  products?: Product[] | null
}

export const buildFamily = (data: FamilyWithRelationsData): FamilyEntity => {
  return new FamilyEntity({
    ...data,
    assignmentModel: (data.assignmentModel as AssignmentModel) ?? null,
    gender: (data.gender as Gender) ?? null,
    products: data.products?.map(buildProduct) || [],
  })
}

export class FamilyRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    name?: string
    familyType?: FamilyType[]
    assignmentModel?: AssignmentModel[]
    payrollQuestion?: boolean
    requiresSize?: boolean
    gender?: Gender[]
    isActive?: boolean
  }) {
    const { name, familyType, isActive, assignmentModel, payrollQuestion, requiresSize, gender } = filters ?? {}

    return and(
      isNull(familyTable.deletedAt),
      name ? sql`lower(${familyTable.name}) like ${`%${name.toLowerCase()}%`}` : undefined,
      familyType && familyType.length > 0
        ? inArray(
            familyTable.isFood,
            familyType.map((ft) => ft === FamilyType.FOOD),
          )
        : undefined,
      isActive !== undefined ? eq(familyTable.isActive, isActive) : undefined,
      assignmentModel && assignmentModel.length > 0
        ? inArray(
            familyTable.assignmentModel,
            assignmentModel,
          )
        : undefined,
      payrollQuestion !== undefined ? eq(familyTable.payrollQuestion, payrollQuestion) : undefined,
      requiresSize !== undefined ? eq(familyTable.requiresSize, requiresSize) : undefined,
      gender && gender.length > 0
        ? inArray(
            familyTable.gender,
            gender)
        : undefined,
    )
  }

  async getById(
    id: string,
    includeRelations?: {
      products?: boolean
    },
  ): Promise<FamilyEntity | null> {
    const family = await this._context.query.familyTable.findFirst({
      where: (family, { eq, isNull }) => and(eq(family.id, id), isNull(family.deletedAt)),
      with: {
        products: includeRelations?.products ? true : undefined,
      },
    })

    return family ? buildFamily(family) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      name?: string
      familyType?: FamilyType[]
      assignmentModel?: AssignmentModel[]
      payrollQuestion?: boolean
      requiresSize?: boolean
      gender?: Gender[]
      isActive?: boolean
    }
    includeRelations?: {
      products?: boolean
    }
  }): Promise<FamilyEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const families = await this._context.query.familyTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (family, { desc, asc }) => [desc(family.updatedAt), asc(family.name)],
      with: {
        products: includeRelations?.products ? true : undefined,
      },
    })

    return families.map(buildFamily)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      name?: string
      familyType?: FamilyType[]
      assignmentModel?: AssignmentModel[]
      payrollQuestion?: boolean
      requiresSize?: boolean
      gender?: Gender[]
      isActive?: boolean
    }
    includeRelations?: {
      products?: boolean
    }
  }): Promise<{
    families: FamilyEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const families = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count({ filters })

    return {
      families,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      name?: string
      familyType?: FamilyType[]
      assignmentModel?: AssignmentModel[]
      payrollQuestion?: boolean
      requiresSize?: boolean
      gender?: Gender[]
      isActive?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(familyTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: FamilyInput): Promise<FamilyEntity> {
    const [family] = await this._context.insert(familyTable).values(data).returning()

    if (!family) {
      throw new Error('Error creating family')
    }

    return buildFamily(family)
  }

  async update(params: FamilyUpdate): Promise<FamilyEntity> {
    const [family] = await this._context
      .update(familyTable)
      .set(params)
      .where(eq(familyTable.id, params.id))
      .returning()

    if (!family) {
      throw new Error('Family not found')
    }

    return buildFamily(family)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(familyTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(familyTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}
