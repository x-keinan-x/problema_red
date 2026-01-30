import { dbClient, and, isNull, inArray, sql, eq, ilike, buildInternalSku } from 'database'
import { InventoryLocation, InventorySubLocation, UnitOfMeasure } from 'domain-clean/enums'
import { InternalSkuDetail as InternalSkuDetailEntity } from 'domain-clean/internal-sku/internal-sku-detail.entity'

import {
  internalSkuDetailTable,
  InternalSkuDetail as InternalSkuDetailSchema,
  InternalSkuDetailInput,
  productTable,
  familyTable,
  internalSkuTable,
  InternalSku,
} from '../schema'

export type InternalSkuDetailWithProductAndFamily = {
  internalSkuId: string
  displayId: number
  certificateGloss: string
  productName: string | null
  familyName: string | null
  isFood: boolean
  internalSkuRecoveryRate: number | undefined
  productRecoveryRate: number | undefined
  familyRecoveryRate: number
  recoveryRateDeletedReason: string | undefined
}

export type InternalSkuDetailWithRelations = InternalSkuDetailSchema & {
  internalSku?: InternalSku
}

export const buildInternalSkuDetail = (
  data: InternalSkuDetailWithRelations,
): InternalSkuDetailEntity => {
  return new InternalSkuDetailEntity({
    ...data,
    measurementUnit: data.measurementUnit as UnitOfMeasure,
    internalSku: data.internalSku ? buildInternalSku(data.internalSku) : null,
    inventoryLocation: data.inventoryLocation as InventoryLocation,
    inventorySubLocation: data.inventorySubLocation as InventorySubLocation,
  })
}

export class InternalSkuDetailRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { search?: string; includeDeleted?: boolean }) {
    const { search, includeDeleted } = filters ?? {}

    return and(
      search ? ilike(internalSkuDetailTable.certificateGloss, `%${search}%`) : undefined,
      includeDeleted ? undefined : isNull(internalSkuDetailTable.deletedAt),
    )
  }

  async create(data: InternalSkuDetailInput): Promise<InternalSkuDetailEntity> {
    const internalSkuDetail = await this._context
      .insert(internalSkuDetailTable)
      .values(data)
      .returning()

    if (!internalSkuDetail) {
      throw new Error('Error creating internal SKU detail')
    }

    return buildInternalSkuDetail(internalSkuDetail[0])
  }

  async getById(id: string): Promise<InternalSkuDetailEntity | null> {
    const internalSkuDetail = await this._context.query.internalSkuDetailTable.findFirst({
      where: (detail, { eq, isNull }) => and(eq(detail.id, id), isNull(detail.deletedAt)),
    })

    return internalSkuDetail ? buildInternalSkuDetail(internalSkuDetail) : null
  }

  async getIdsByInternalSkuIds(internalSkuIds: string[]): Promise<string[]> {
    const details = await this._context
      .select({ id: internalSkuDetailTable.id })
      .from(internalSkuDetailTable)
      .where(
        and(
          inArray(internalSkuDetailTable.internalSkuId, internalSkuIds),
          isNull(internalSkuDetailTable.deletedAt),
        ),
      )

    return details.map((detail) => detail.id)
  }

  async getRecoveryRateStats() {
    const [result] = await this._context
      .select({
        total: sql<number>`COUNT(${internalSkuTable.id})`,
        exceptions: sql<number>`
          COUNT(
            CASE
              WHEN ${internalSkuTable.recoveryRate} IS NOT NULL
                OR ${productTable.recoveryRate} IS NOT NULL
              THEN 1
              ELSE NULL
            END
          )
        `,
        avgRecoveryRate: sql<number>`
          AVG(
            COALESCE(
              ${internalSkuTable.recoveryRate},
              ${productTable.recoveryRate},
              ${familyTable.recoveryRate},
              0
            )
          )
        `,
      })
      .from(internalSkuTable)
      .leftJoin(productTable, eq(internalSkuTable.productId, productTable.id))
      .leftJoin(familyTable, eq(productTable.familyId, familyTable.id))

    return {
      total: Number(result.total),
      exceptions: Number(result.exceptions),
      exceptionRate: result.total > 0 ? Number(result.exceptions) / Number(result.total) : 0,
      avgRecoveryRate: Number(result.avgRecoveryRate ?? 0),
    }
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
    }
  }): Promise<InternalSkuDetailEntity[]> {
    const { limit, offset, filters } = params

    const internalSkuDetails = await this._context.query.internalSkuDetailTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (internalSkuDetail, { desc }) => desc(internalSkuDetail.createdAt),
    })

    return internalSkuDetails.map(buildInternalSkuDetail)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
    }
  }): Promise<{
    internalSkuDetails: InternalSkuDetailEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const internalSkuDetails = await this.list({
      limit: pageSize,
      offset,
      filters,
    })

    const totalCount = await this.count({ filters })

    return {
      internalSkuDetails,
      totalCount,
    }
  }

  async listPaginatedWithProductAndFamily(params: {
    page: number
    pageSize: number
    includeDeleted?: boolean
    filters?: {
      search?: string
    }
  }): Promise<{
    internalSkuWithRelations: InternalSkuDetailWithProductAndFamily[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const rawDetails = await this._context
      .select({
        internalSkuId: internalSkuTable.id,
        displayId: internalSkuDetailTable.displayId,
        certificateGloss: internalSkuDetailTable.certificateGloss,
        productName: productTable.name,
        familyName: familyTable.name,
        isFood: familyTable.isFood,
        internalSkuRecoveryRate: internalSkuTable.recoveryRate,
        productRecoveryRate: productTable.recoveryRate,
        familyRecoveryRate: familyTable.recoveryRate,
        recoveryRateDeletedReason: internalSkuTable.recoveryRateDeletedReason,
      })
      .from(internalSkuDetailTable)
      .leftJoin(internalSkuTable, eq(internalSkuDetailTable.internalSkuId, internalSkuTable.id))
      .leftJoin(productTable, eq(internalSkuTable.productId, productTable.id))
      .leftJoin(familyTable, eq(productTable.familyId, familyTable.id))
      .where(this.buildWhereClause(filters))
      .limit(pageSize)
      .offset(offset)
      .orderBy(sql`${internalSkuDetailTable.certificateGloss} ASC`)

    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(internalSkuDetailTable)
      .where(this.buildWhereClause(filters))

    const internalSkuWithRelations = rawDetails.map((row) => ({
      internalSkuId: row.internalSkuId ?? '',
      displayId: row.displayId ?? null,
      certificateGloss: row.certificateGloss ?? '',
      productName: row.productName,
      familyName: row.familyName,
      isFood: row.isFood ?? false,
      internalSkuRecoveryRate: row.internalSkuRecoveryRate ?? undefined,
      productRecoveryRate: row.productRecoveryRate ?? undefined,
      familyRecoveryRate: row.familyRecoveryRate ?? 0,
      recoveryRateDeletedReason: row.recoveryRateDeletedReason ?? '',
    }))

    return {
      internalSkuWithRelations,
      totalCount: Number(count),
    }
  }

  async count(params: {
    filters?: {
      search?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(internalSkuDetailTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<number> {
    const result = await this._context
      .update(internalSkuDetailTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(and(inArray(internalSkuDetailTable.id, ids), isNull(internalSkuDetailTable.deletedAt)))

    return result.rowCount || 0
  }

  async update(params: InternalSkuDetailInput): Promise<InternalSkuDetailEntity> {
    const internalSkuDetail = await this._context
      .update(internalSkuDetailTable)
      .set(params)
      .where(eq(internalSkuDetailTable.internalSkuId, params.internalSkuId))
      .returning()

    if (!internalSkuDetail) {
      throw new Error('Internal SKU detail not found')
    }

    return buildInternalSkuDetail(internalSkuDetail[0])
  }
}
