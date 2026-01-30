import {
  dbClient,
  eq,
  sql,
  and,
  isNull,
  inArray,
  ilike,
  buildInternalSku,
  buildOfferor,
} from 'database'
import { FamilyType } from 'domain-clean/enums'
import { OfferorSku as OfferorSkuEntity } from 'domain-clean/offeror-sku/offeror-sku.entity'

import {
  offerorSkuTable,
  OfferorSkuInput,
  OfferorSkuUpdate,
  InternalSku,
  OfferorSku as OfferorSkuSchema,
  Offeror,
  familyTable,
  internalSkuTable,
  productTable,
} from '../schema'

type OfferorSkuWithRelations = OfferorSkuSchema & {
  internalSku?: InternalSku | null
  offeror?: Offeror | null
}

export const buildOfferorSku = (data: OfferorSkuWithRelations): OfferorSkuEntity => {
  return new OfferorSkuEntity({
    ...data,
    internalSku: data.internalSku ? buildInternalSku(data.internalSku) : null,
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
  })
}

export class OfferorSkuRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    offerorId?: string
    internalSkuId?: string
    isActive?: boolean
    search?: string
  }) {
    const { offerorId, internalSkuId, isActive, search } = filters ?? {}

    return and(
      isNull(offerorSkuTable.deletedAt),
      search ? ilike(offerorSkuTable.code, `%${search}%`) : undefined,
      offerorId ? eq(offerorSkuTable.offerorId, offerorId) : undefined,
      internalSkuId ? eq(offerorSkuTable.internalSkuId, internalSkuId) : undefined,
      isActive !== undefined ? eq(offerorSkuTable.isActive, isActive) : undefined,
    )
  }

  async getById(id: string): Promise<OfferorSkuEntity | null> {
    const offerorSku = await this._context.query.offerorSkuTable.findFirst({
      where: (offerorSku, { eq, isNull }) =>
        and(eq(offerorSku.id, id), isNull(offerorSku.deletedAt)),
    })

    return offerorSku ? buildOfferorSku(offerorSku) : null
  }

  async getByCode(
    code: string,
    filters?: { offerorId?: string },
  ): Promise<OfferorSkuEntity | null> {
    const { offerorId } = filters ?? {}

    const offerorSku = await this._context.query.offerorSkuTable.findFirst({
      where: (offerorSku, { eq, isNull }) =>
        and(
          eq(offerorSku.code, code),
          isNull(offerorSku.deletedAt),
          offerorId ? eq(offerorSku.offerorId, offerorId) : undefined,
        ),
    })

    return offerorSku ? buildOfferorSku(offerorSku) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      offerorId?: string
      internalSkuId?: string
      isActive?: boolean
    }
  }): Promise<OfferorSkuEntity[]> {
    const { limit, offset, filters } = params

    const offerorSkus = await this._context.query.offerorSkuTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (offerorSku, { desc }) => desc(offerorSku.createdAt),
    })

    return offerorSkus.map(buildOfferorSku)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      offerorId?: string
      internalSkuId?: string
      isActive?: boolean
      search?: string
    }
  }): Promise<{
    offerorSkus: OfferorSkuEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const offerorSkus = await this.list({
      limit: pageSize,
      offset,
      filters,
    })

    const totalCount = await this.count({ filters })

    return {
      offerorSkus,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      offerorId?: string
      internalSkuId?: string
      isActive?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(offerorSkuTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: OfferorSkuInput): Promise<OfferorSkuEntity> {
    const offerorSku = await this._context.insert(offerorSkuTable).values(data).returning()

    if (!offerorSku) {
      throw new Error('Error creating offeror SKU')
    }

    return buildOfferorSku(offerorSku[0])
  }

  async update(params: OfferorSkuUpdate): Promise<OfferorSkuEntity> {
    const [offerorSku] = await this._context
      .update(offerorSkuTable)
      .set(params)
      .where(eq(offerorSkuTable.id, params.id))
      .returning()

    if (!offerorSku) {
      throw new Error('Offeror SKU not found')
    }

    return buildOfferorSku(offerorSku)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(offerorSkuTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorSkuTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async getIdsByInternalSkuIds(internalSkuIds: string[]): Promise<string[]> {
    const offerorSkus = await this._context
      .select({ id: offerorSkuTable.id })
      .from(offerorSkuTable)
      .where(
        and(
          inArray(offerorSkuTable.internalSkuId, internalSkuIds),
          isNull(offerorSkuTable.deletedAt),
        ),
      )

    return offerorSkus.map((sku) => sku.id)
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<number> {
    const result = await this._context
      .update(offerorSkuTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(and(inArray(offerorSkuTable.id, ids), isNull(offerorSkuTable.deletedAt)))

    return result.rowCount || 0
  }

  async getFamilyTypeByOfferorSkuId(offerorSkuId: string): Promise<FamilyType | null> {
    const [result] = await this._context
      .select({
        value: familyTable.isFood,
      })
      .from(offerorSkuTable)
      .innerJoin(internalSkuTable, eq(internalSkuTable.id, offerorSkuTable.internalSkuId))
      .innerJoin(productTable, eq(productTable.id, internalSkuTable.productId))
      .innerJoin(familyTable, eq(familyTable.id, productTable.familyId))
      .where(and(eq(offerorSkuTable.id, offerorSkuId), isNull(offerorSkuTable.deletedAt)))
      .limit(1)

    if (!result) return null

    return result.value ? FamilyType.FOOD : FamilyType.NON_FOOD
  }
}
