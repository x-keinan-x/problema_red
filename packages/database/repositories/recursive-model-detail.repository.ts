import { dbClient, eq, isNull, and, sql } from 'database'
import { RecursiveModelDetail as RecursiveModelDetailEntity } from 'domain-clean/recursive-model-detail/recursive-model-detail.entity'

import { RecursiveModel } from '../schema'
import {
  RecursiveModelDetailInput,
  recursiveModelDetailTable,
  RecursiveModelDetailUpdate,
  type RecursiveModelDetail,
} from '../schema/recursive-model-detail'
import { calculatePagination } from '../utils'
import { buildRecursiveModel } from './recursive-model.repository'

type RecursiveModelDetailWithRelations = RecursiveModelDetail & {
  recursiveModel?: RecursiveModel
}

export const buildRecursiveModelDetail = (
  data: RecursiveModelDetailWithRelations,
): RecursiveModelDetailEntity => {
  return new RecursiveModelDetailEntity({
    ...data,
    recursiveModel: data.recursiveModel ? buildRecursiveModel(data.recursiveModel) : null,
  })
}

export class RecursiveModelDetailRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { recursiveModelId?: string }) {
    const { recursiveModelId } = filters ?? {}

    return and(
      isNull(recursiveModelDetailTable.deletedAt),
      recursiveModelId
        ? eq(recursiveModelDetailTable.recursiveModelId, recursiveModelId)
        : undefined,
    )
  }

  async create(data: RecursiveModelDetailInput): Promise<RecursiveModelDetailEntity> {
    const [recursiveModelDetail] = await this._context
      .insert(recursiveModelDetailTable)
      .values(data)
      .returning()

    if (!recursiveModelDetail) {
      throw new Error('Error creating recursive model detail')
    }

    return buildRecursiveModelDetail(recursiveModelDetail)
  }

  async getById(params: {
    id: string
    includeRelations?: {
      recursiveModel?: boolean
    }
  }): Promise<RecursiveModelDetailEntity | null> {
    const recursiveModelDetail = await this._context.query.recursiveModelDetailTable.findFirst({
      where: (guide, { and, eq, isNull }) => and(eq(guide.id, params.id), isNull(guide.deletedAt)),
      with: {
        recursiveModel: params.includeRelations?.recursiveModel ? true : undefined,
      },
    })

    return recursiveModelDetail ? buildRecursiveModelDetail(recursiveModelDetail) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      recursiveModelId?: string
    }
    includeRelations?: {
      recursiveModel?: boolean
    }
  }): Promise<RecursiveModelDetailEntity[]> {
    const { limit, offset, includeRelations, filters } = params

    const recursiveModelDetails = await this._context.query.recursiveModelDetailTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (detail, { asc }) => [asc(detail.distance)],
      with: {
        recursiveModel: includeRelations?.recursiveModel ? true : undefined,
      },
    })

    return recursiveModelDetails.map(buildRecursiveModelDetail)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    includeRelations?: {
      recursiveModel?: boolean
    }
  }): Promise<{
    recursiveModelDetails: RecursiveModelDetailEntity[]
    totalCount: number
  }> {
    const { page, pageSize, includeRelations } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const recursiveModelDetails = await this.list({
      limit,
      offset,
      includeRelations,
    })

    const totalCount = await this.count()

    return {
      recursiveModelDetails,
      totalCount,
    }
  }

  async count(): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(recursiveModelDetailTable)
      .where(this.buildWhereClause())

    return Number(count)
  }

  async update(params: RecursiveModelDetailUpdate): Promise<RecursiveModelDetailEntity> {
    const [recursiveModelDetail] = await this._context
      .update(recursiveModelDetailTable)
      .set(params)
      .where(eq(recursiveModelDetailTable.id, params.id))
      .returning()

    if (!recursiveModelDetail) {
      throw new Error('Recursive model detail not found')
    }

    return buildRecursiveModelDetail(recursiveModelDetail)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<RecursiveModelDetailEntity> {
    const [deletedRecursiveModelDetail] = await this._context
      .update(recursiveModelDetailTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(recursiveModelDetailTable.id, id))
      .returning()

    if (!deletedRecursiveModelDetail) {
      throw new Error('Recursive model detail not found')
    }

    return buildRecursiveModelDetail(deletedRecursiveModelDetail)
  }
}
