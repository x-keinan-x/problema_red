import { dbClient, eq, sql, and, isNull } from 'database'
import { Seal as SealEntity } from 'domain-clean/seal/seal.entity'

import {
  Seal as SealSchema,
  SealToInternalSkuDetail as SealToInternalSkuDetailSchema,
  sealTable,
  SealInput,
  SealUpdate,
  sealToInternalSkuDetailTable,
} from '../schema'
import { buildSealToInternalSkuDetail } from './seal-to-internal-sku-detail.repository'

export type SealWithRelationsData = SealSchema & {
  sealToInternalSkuDetails?: SealToInternalSkuDetailSchema[] | null
  sealToInternalSkuCount?: number
}

export const buildSeal = (data: SealWithRelationsData): SealEntity => {
  return new SealEntity({
    ...data,
    sealToInternalSkuDetails: data.sealToInternalSkuDetails
      ? data.sealToInternalSkuDetails.map(buildSealToInternalSkuDetail)
      : [],
    sealToInternalSkuCount: data.sealToInternalSkuCount ?? 0,
  })
}

export class SealRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { search?: string; isActive?: boolean }) {
    const { search, isActive } = filters ?? {}

    return and(
      isNull(sealTable.deletedAt),
      search ? sql`lower(${sealTable.gloss}) like ${`%${search.toLowerCase()}%`}` : undefined,
      isActive !== undefined ? eq(sealTable.isActive, isActive) : undefined,
    )
  }

  async getById(
    id: string,
    includeRelations?: {
      sealToInternalSkus?: boolean
    },
  ): Promise<SealEntity | null> {
    const seal = await this._context.query.sealTable.findFirst({
      where: (seal, { eq, isNull }) => and(eq(seal.id, id), isNull(seal.deletedAt)),
      with: {
        sealToInternalSkuDetails: includeRelations?.sealToInternalSkus ? true : undefined,
      },
    })

    return seal ? buildSeal(seal) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      gloss?: string
      isActive?: boolean
    }
    includeRelations?: {
      sealToInternalSkuDetails?: boolean
    }
    includeCount?: boolean
  }): Promise<SealWithRelationsData[]> {
    const { limit, offset, filters, includeRelations, includeCount } = params

    const seals = await this._context.query.sealTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (seal, { desc, asc }) => [desc(seal.updatedAt), asc(seal.displayId)],
      with: {
        sealToInternalSkuDetails: includeRelations?.sealToInternalSkuDetails ? true : undefined,
      },
    })

    const sealsWithCount = includeCount
      ? await Promise.all(
          seals.map(async (seal) => {
            const [{ count }] = await this._context
              .select({ count: sql<number>`count(*)` })
              .from(sealToInternalSkuDetailTable)
              .where(eq(sealToInternalSkuDetailTable.sealId, seal.id))

            return {
              ...seal,
              sealToInternalSkuCount: Number(count),
            }
          }),
        )
      : seals

    return sealsWithCount.map(buildSeal)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      isActive?: boolean
    }
    includeRelations?: {
      sealToInternalSkuDetails?: boolean
    }
    includeCount?: boolean
  }): Promise<{
    seals: SealWithRelationsData[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations, includeCount } = params
    const offset = (page - 1) * pageSize

    const seals = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
      includeCount,
    })

    const totalCount = await this.count({ filters })

    return {
      seals,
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
      .from(sealTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: SealInput): Promise<SealEntity> {
    const [seal] = await this._context.insert(sealTable).values(data).returning()

    if (!seal) {
      throw new Error('Error creating seal')
    }

    return buildSeal(seal)
  }

  async update(params: SealUpdate): Promise<SealEntity> {
    const [seal] = await this._context
      .update(sealTable)
      .set(params)
      .where(eq(sealTable.id, params.id))
      .returning()

    if (!seal) {
      throw new Error('Seal not found')
    }

    return buildSeal(seal)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(sealTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(sealTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}
