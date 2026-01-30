import {
  dbClient,
  eq,
  sql,
  and,
  isNull,
  inArray,
  buildInternalSkuDetail,
  buildProduct,
  ilike,
} from 'database'
import { Priority, ClothingSize } from 'domain-clean/enums'
import { InternalSku as InternalSkuEntity } from 'domain-clean/internal-sku/internal-sku.entity'

import {
  internalSkuTable,
  InternalSku as InternalSkuSchema,
  InternalSkuInput,
  InternalSkuUpdate,
  Product,
  InternalSkuDetail,
} from '../schema'

export type InternalSkuWithRelations = InternalSkuSchema & {
  internalSkuDetail?: InternalSkuDetail
  product?: Product
}

export const buildInternalSku = (data: InternalSkuWithRelations): InternalSkuEntity => {
  return new InternalSkuEntity({
    ...data,
    priority: data.priority as Priority,
    size: data.size as ClothingSize | null,
    internalSkuDetail: data.internalSkuDetail
      ? buildInternalSkuDetail(data.internalSkuDetail)
      : null,
    product: data.product ? buildProduct(data.product) : null,
  })
}

export class InternalSkuRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    productId?: string
    code?: string
    priority?: Priority
    isActive?: boolean
    search?: string
  }) {
    const { productId, code, priority, isActive, search } = filters ?? {}

    return and(
      isNull(internalSkuTable.deletedAt),
      productId ? eq(internalSkuTable.productId, productId) : undefined,
      code ? sql`lower(${internalSkuTable.code}) like ${`%${code.toLowerCase()}%`}` : undefined,
      priority ? eq(internalSkuTable.priority, priority) : undefined,
      isActive !== undefined ? eq(internalSkuTable.isActive, isActive) : undefined,
      search ? ilike(internalSkuTable.code, `%${search}%`) : undefined,
    )
  }

  async getById(
    id: string,
    includeRelations?: { internalSkuDetail: boolean; product: boolean },
  ): Promise<InternalSkuEntity | null> {
    const internalSku = await this._context.query.internalSkuTable.findFirst({
      where: (internalSku, { eq, isNull }) =>
        and(eq(internalSku.id, id), isNull(internalSku.deletedAt)),
      with: {
        internalSkuDetail: includeRelations?.internalSkuDetail ? true : undefined,
        product: includeRelations?.product ? true : undefined,
      },
    })

    return internalSku ? buildInternalSku(internalSku) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      productId?: string
      code?: string
      priority?: Priority
      isActive?: boolean
      search?: string
    }
    includeRelations?: {
      internalSkuDetail?: boolean
      product?: boolean
    }
  }): Promise<InternalSkuEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const internalSkus = await this._context.query.internalSkuTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (internalSku, { desc }) => desc(internalSku.createdAt),
      with: {
        internalSkuDetail: includeRelations?.internalSkuDetail ? true : undefined,
        product: includeRelations?.product ? true : undefined,
      },
    })

    return internalSkus.map(buildInternalSku)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      productId?: string
      code?: string
      priority?: Priority
      isActive?: boolean
      search?: string
    }
    includeRelations?: {
      internalSkuDetail?: boolean
      product?: boolean
    }
  }): Promise<{
    internalSkus: InternalSkuEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const internalSkus = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count({ filters })

    return {
      internalSkus,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      productId?: string
      code?: string
      priority?: Priority
      isActive?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(internalSkuTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: InternalSkuInput): Promise<InternalSkuEntity> {
    const [internalSku] = await this._context.insert(internalSkuTable).values(data).returning()

    if (!internalSku) {
      throw new Error('Error creating internal SKU')
    }

    return buildInternalSku(internalSku)
  }

  async update(params: InternalSkuUpdate): Promise<InternalSkuEntity> {
    const internalSku = await this._context
      .update(internalSkuTable)
      .set(params)
      .where(eq(internalSkuTable.id, params.id))
      .returning()

    if (!internalSku) {
      throw new Error('Internal SKU not found')
    }

    return buildInternalSku(internalSku[0])
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(internalSkuTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(internalSkuTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async getIdsByProductIds(productIds: string[]): Promise<string[]> {
    const internalSkus = await this._context
      .select({ id: internalSkuTable.id })
      .from(internalSkuTable)
      .where(
        and(inArray(internalSkuTable.productId, productIds), isNull(internalSkuTable.deletedAt)),
      )

    return internalSkus.map((sku) => sku.id)
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<number> {
    const result = await this._context
      .update(internalSkuTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(and(inArray(internalSkuTable.id, ids), isNull(internalSkuTable.deletedAt)))

    return result.rowCount || 0
  }
}
