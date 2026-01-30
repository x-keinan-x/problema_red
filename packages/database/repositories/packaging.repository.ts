import { dbClient, eq, sql, and, isNull } from 'database'
import { PackagingUnitMeasure } from 'domain-clean/enums'
import { Packaging as PackagingEntity } from 'domain-clean/packaging/packaging.entity'

import { Packaging, PackagingInput, packagingTable, PackagingUpdate } from '../schema'

export const buildPackaging = (data: Packaging): PackagingEntity => {
  return new PackagingEntity({
    ...data,
    unitMeasure: data.unitMeasure as PackagingUnitMeasure,
  })
}

export class PackagingRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string
    isActive?: boolean
    internalSkuDetailId?: string
  }) {
    const { search, isActive, internalSkuDetailId } = filters ?? {}

    return and(
      isNull(packagingTable.deletedAt),
      search
        ? sql`lower(${packagingTable.description}) like ${`%${search.toLowerCase()}%`}`
        : undefined,
      isActive !== undefined ? eq(packagingTable.isActive, isActive) : undefined,
      internalSkuDetailId ? eq(packagingTable.internalSkuDetailId, internalSkuDetailId) : undefined,
    )
  }

  async getById(id: string): Promise<PackagingEntity | null> {
    const packaging = await this._context.query.packagingTable.findFirst({
      where: (packaging, { eq, isNull }) => and(eq(packaging.id, id), isNull(packaging.deletedAt)),
    })

    return packaging ? buildPackaging(packaging) : null
  }

  async getInternalSkuDetailId(id: string): Promise<PackagingEntity | null> {
    const packaging = await this._context.query.packagingTable.findFirst({
      where: (packaging, { eq, isNull }) =>
        and(eq(packaging.internalSkuDetailId, id), isNull(packaging.deletedAt)),
    })

    return packaging ? buildPackaging(packaging) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      gloss?: string
      isActive?: boolean
      internalSkuDetailId?: string
    }
    includeCount?: boolean
  }): Promise<Packaging[]> {
    const { limit, offset, filters } = params

    const packagings = await this._context.query.packagingTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (packaging, { desc, asc }) => [desc(packaging.updatedAt), asc(packaging.displayId)],
    })

    return packagings.map(buildPackaging)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      isActive?: boolean
    }
    includeCount?: boolean
  }): Promise<{
    packagings: Packaging[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeCount } = params
    const offset = (page - 1) * pageSize

    const packagings = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeCount,
    })

    const totalCount = await this.count({ filters })

    return {
      packagings,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      gloss?: string
      isActive?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(packagingTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: PackagingInput): Promise<PackagingEntity> {
    const [packaging] = await this._context.insert(packagingTable).values(data).returning()

    if (!packaging) {
      throw new Error('Error creating packaging')
    }

    return buildPackaging(packaging)
  }

  async update(params: PackagingUpdate): Promise<PackagingEntity> {
    const [packaging] = await this._context
      .update(packagingTable)
      .set(params)
      .where(eq(packagingTable.id, params.id))
      .returning()

    if (!packaging) {
      throw new Error('Packaging not found')
    }

    return buildPackaging(packaging)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(packagingTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(packagingTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}
