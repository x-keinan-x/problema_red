import { dbClient, eq, isNull, and, sql, ilike } from 'database'
import { Priority } from 'domain-clean/enums'
import { RecursiveModel as RecursiveModelEntity } from 'domain-clean/recursive-model/recursive-model.entity'

import {
  RecursiveModelInput,
  recursiveModelTable,
  RecursiveModelUpdate,
  type RecursiveModel,
} from '../schema/recursive-model'
import { calculatePagination } from '../utils'

type RecursiveModelWithRelations = RecursiveModel

export const buildRecursiveModel = (data: RecursiveModelWithRelations): RecursiveModelEntity => {
  return new RecursiveModelEntity({
    ...data,
    priorities: data.priorities as Priority[],
  })
}

export class RecursiveModelRepository {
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
      isNull(recursiveModelTable.deletedAt),
      search ? ilike(recursiveModelTable.name, `%${search}%`) : undefined,
      isActive ? eq(recursiveModelTable.isActive, isActive) : undefined,
    )
  }

  async create(data: RecursiveModelInput): Promise<RecursiveModelEntity> {
    const [recursiveModel] = await this._context
      .insert(recursiveModelTable)
      .values(data)
      .returning()

    if (!recursiveModel) {
      throw new Error('Error creating recursive model')
    }

    return buildRecursiveModel(recursiveModel)
  }

  async getById(params: { id: string }): Promise<RecursiveModelEntity | null> {
    const recursiveModel = await this._context.query.recursiveModelTable.findFirst({
      where: (guide, { and, eq, isNull }) => and(eq(guide.id, params.id), isNull(guide.deletedAt)),
    })

    return recursiveModel ? buildRecursiveModel(recursiveModel) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      isValid?: boolean
    }
  }): Promise<RecursiveModelEntity[]> {
    const { limit, offset, filters } = params

    const recursiveModels = await this._context.query.recursiveModelTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (guide, { desc }) => [desc(guide.createdAt)],
    })

    return recursiveModels.map(buildRecursiveModel)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      isValid?: boolean
    }
  }): Promise<{
    recursiveModels: RecursiveModelEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const recursiveModels = await this.list({
      limit,
      offset,
      filters,
    })

    const totalCount = await this.count({ filters })

    return {
      recursiveModels,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      search?: string
      isValid?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(recursiveModelTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async update(params: RecursiveModelUpdate): Promise<RecursiveModelEntity> {
    const [recursiveModel] = await this._context
      .update(recursiveModelTable)
      .set(params)
      .where(eq(recursiveModelTable.id, params.id))
      .returning()

    if (!recursiveModel) {
      throw new Error('Recursive model not found')
    }

    return buildRecursiveModel(recursiveModel)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<RecursiveModelEntity> {
    const [deletedRecursiveModel] = await this._context
      .update(recursiveModelTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(recursiveModelTable.id, id))
      .returning()

    if (!deletedRecursiveModel) {
      throw new Error('Recursive model not found')
    }

    return buildRecursiveModel(deletedRecursiveModel)
  }
}
