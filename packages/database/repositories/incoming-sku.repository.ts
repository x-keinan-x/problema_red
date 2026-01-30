import { dbClient, eq, sql, and, isNull, ilike, buildOfferor } from 'database'
import { IncomingSkuStatus } from 'domain-clean/enums'
import { IncomingSku as IncomingSkuEntity } from 'domain-clean/incoming-sku/incoming-sku.entity'

import {
  incomingSkuTable,
  IncomingSkuInput,
  IncomingSkuUpdate,
  IncomingSku as IncomingSkuSchema,
  Offeror,
} from '../schema'

type IncomingSkuWithRelations = IncomingSkuSchema & {
  offeror?: Offeror | null
}

export const buildIncomingSku = (data: IncomingSkuWithRelations): IncomingSkuEntity => {
  return new IncomingSkuEntity({
    ...data,
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
    status: data.status as IncomingSkuStatus,
  })
}

export class IncomingSkuRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { search?: string; status?: IncomingSkuStatus }) {
    const { search, status } = filters ?? {}

    return and(
      isNull(incomingSkuTable.deletedAt),
      search ? ilike(incomingSkuTable.skuGloss, `%${search}%`) : undefined,
      status ? eq(incomingSkuTable.status, status) : undefined,
    )
  }

  async getById(id: string): Promise<IncomingSkuEntity | null> {
    const incomingSku = await this._context.query.incomingSkuTable.findFirst({
      where: (incomingSku, { eq, isNull }) =>
        and(eq(incomingSku.id, id), isNull(incomingSku.deletedAt)),
    })

    return incomingSku ? buildIncomingSku(incomingSku) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      status?: IncomingSkuStatus
    }
    includeRelations?: {
      offeror?: boolean
    }
  }): Promise<IncomingSkuEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const incomingSkus = await this._context.query.incomingSkuTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (incomingSku, { desc }) => desc(incomingSku.createdAt),
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
      },
    })

    return incomingSkus.map(buildIncomingSku)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      status?: IncomingSkuStatus
    }
    includeRelations?: {
      offeror?: boolean
    }
  }): Promise<{
    incomingSkus: IncomingSkuEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const incomingSkus = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count({ filters })

    return {
      incomingSkus,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      search?: string
      status?: IncomingSkuStatus
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(incomingSkuTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: IncomingSkuInput): Promise<IncomingSkuEntity> {
    const incomingSku = await this._context.insert(incomingSkuTable).values(data).returning()

    if (!incomingSku) {
      throw new Error('Error creating incoming SKU')
    }

    return buildIncomingSku(incomingSku[0])
  }

  async getOrCreate(input: IncomingSkuInput) {
    const [inserted] = await this._context
      .insert(incomingSkuTable)
      .values(input)
      .onConflictDoNothing({
        target: [incomingSkuTable.offerorId, incomingSkuTable.offerorSkuCode],
      })
      .returning()

    if (inserted) {
      return buildIncomingSku(inserted)
    }

    const existing = await this._context.query.incomingSkuTable.findFirst({
      where: (incomingSku, { eq, and, isNull }) =>
        and(
          eq(incomingSku.offerorId, input.offerorId),
          eq(incomingSku.offerorSkuCode, input.offerorSkuCode),
          isNull(incomingSku.deletedAt),
        ),
    })

    if (!existing) {
      throw new Error('IncomingSku not found after conflict (unexpected state)')
    }

    return buildIncomingSku(existing)
  }

  async createIgnoreDuplicate(input: IncomingSkuInput) {
    const result = await this._context
      .insert(incomingSkuTable)
      .values(input)
      .onConflictDoNothing({
        target: [incomingSkuTable.offerorId, incomingSkuTable.offerorSkuCode],
      })
      .returning()

    if (result.length === 0) return null

    return buildIncomingSku(result[0])
  }

  async update(params: IncomingSkuUpdate): Promise<IncomingSkuEntity> {
    const [incomingSku] = await this._context
      .update(incomingSkuTable)
      .set(params)
      .where(eq(incomingSkuTable.id, params.id))
      .returning()

    if (!incomingSku) {
      throw new Error('Incoming SKU not found')
    }

    return buildIncomingSku(incomingSku)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(incomingSkuTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(incomingSkuTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}
