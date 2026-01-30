import { dbClient, eq, sql, and, inArray } from 'database'
import { HistoryAction } from 'domain-clean/enums'
import { ProductHistory as ProductHistoryEntity } from 'domain-clean/product-history/product-history.entity'

import { 
  productHistoryTable, 
  ProductHistory as ProductHistorySchema,
  ProductHistoryInput, 
  ProductHistoryInsertInput,
  ProductHistoryUpdateInput,
  Product,
  User
} from '../schema'
import { buildProduct } from './product.repository'
import { buildUser } from './user.repository'

type ProductHistoryWithRelationsData = ProductHistorySchema & {
  product?: Product | null
  createdByUser?: User | null
}

export const buildProductHistory = (data: ProductHistoryWithRelationsData): ProductHistoryEntity => {
  return new ProductHistoryEntity({
    ...data,
    action: data.action as HistoryAction,
    product: data.product ? buildProduct(data.product) : null,
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
  })
}

export class ProductHistoryRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    productId?: string | string[]
    fieldChanged?: string | string[]
    action?: HistoryAction | HistoryAction[]
    createdBy?: string
  }) {
    const { productId, fieldChanged, action, createdBy } = filters ?? {}

    return and(
      productId ? 
        Array.isArray(productId) 
          ? inArray(productHistoryTable.productId, productId)
          : eq(productHistoryTable.productId, productId) 
        : undefined,
      fieldChanged ? 
        Array.isArray(fieldChanged) 
          ? inArray(productHistoryTable.fieldChanged, fieldChanged)
          : eq(productHistoryTable.fieldChanged, fieldChanged) 
        : undefined,
      action ? 
        Array.isArray(action) 
          ? inArray(productHistoryTable.action, action)
          : eq(productHistoryTable.action, action) 
        : undefined,
      createdBy ? eq(productHistoryTable.createdBy, createdBy) : undefined,
    )
  }

  async getById(id: string, includeRelations?: {
    product?: boolean
    createdByUser?: boolean
  }): Promise<ProductHistoryEntity | null> {
    const historyRecord = await this._context.query.productHistoryTable.findFirst({
      where: (history, { eq }) => eq(history.id, id),
      with: {
        product: includeRelations?.product ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    return historyRecord ? buildProductHistory(historyRecord) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    includeRelations?: {
      product?: boolean
      createdByUser?: boolean
    }
    filters?: {
      productId?: string | string[]
      fieldChanged?: string | string[]
      action?: HistoryAction | HistoryAction[]
      createdBy?: string
    }
  }): Promise<ProductHistoryEntity[]> {
    const { limit, offset, includeRelations, filters } = params

    const historyRecords = await this._context.query.productHistoryTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (history, { desc }) => desc(history.createdAt),
      with: {
        product: includeRelations?.product ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    return historyRecords.map(buildProductHistory)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      productId?: string | string[]
      fieldChanged?: string | string[]
      action?: HistoryAction | HistoryAction[]
      createdBy?: string
    }
    includeRelations?: {
      product?: boolean
      createdByUser?: boolean
    }
  }): Promise<{
    historyRecords: ProductHistoryEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const historyRecords = await this._context.query.productHistoryTable.findMany({
      limit: pageSize,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (history, { desc }) => [desc(history.createdAt)],
      with: {
        product: includeRelations?.product ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    const totalCount = await this.count({ filters })

    return {
      historyRecords: historyRecords.map(buildProductHistory),
      totalCount,
    }
  }

  async listByProductId(params: {
    productId: string
    page: number
    pageSize: number
    includeRelations?: {
      product?: boolean
      createdByUser?: boolean
    }
  }): Promise<{
    historyRecords: ProductHistoryEntity[]
    totalCount: number
  }> {
    return this.listPaginated({
      ...params,
      filters: { productId: params.productId }
    })
  }

  async count(params: {
    filters?: {
      productId?: string | string[]
      fieldChanged?: string | string[]
      action?: HistoryAction | HistoryAction[]
      createdBy?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(productHistoryTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: ProductHistoryInput): Promise<ProductHistoryEntity> {
    const [historyRecord] = await this._context.insert(productHistoryTable).values(data).returning()

    if (!historyRecord) {
      throw new Error('Error creating product history record')
    }

    return buildProductHistory(historyRecord)
  }

  async createMany(data: ProductHistoryInsertInput[]): Promise<ProductHistoryEntity[]> {
    const historyRecords = await this._context.insert(productHistoryTable).values(data).returning()

    return historyRecords.map(buildProductHistory)
  }

  async update(params: ProductHistoryUpdateInput): Promise<ProductHistoryEntity> {
    const [historyRecord] = await this._context
      .update(productHistoryTable)
      .set(params)
      .where(eq(productHistoryTable.id, params.id))
      .returning()

    if (!historyRecord) {
      throw new Error('Product history record not found')
    }

    return buildProductHistory(historyRecord)
  }
}
