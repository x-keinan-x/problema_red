import { dbClient, eq, sql, and, inArray } from 'database'
import { HistoryAction } from 'domain-clean/enums'
import { OfferorHistory as OfferorHistoryEntity } from 'domain-clean/offeror-history/offeror-history.entity'

import { 
  offerorHistoryTable, 
  OfferorHistory as OfferorHistorySchema,
  OfferorHistoryInput, 
  OfferorHistoryInsertInput,
  OfferorHistoryUpdateInput,
  Offeror,
  User
} from '../schema'
import { buildOfferor } from './offeror.repository'
import { buildUser } from './user.repository'

type OfferorHistoryWithRelationsData = OfferorHistorySchema & {
  offeror?: Offeror | null
  createdByUser?: User | null
}

export const buildOfferorHistory = (data: OfferorHistoryWithRelationsData): OfferorHistoryEntity => {
  return new OfferorHistoryEntity({
    ...data,
    action: data.action as HistoryAction,
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
  })
}

export class OfferorHistoryRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    offerorId?: string | string[]
    fieldChanged?: string | string[]
    action?: HistoryAction | HistoryAction[]
    createdBy?: string
  }) {
    const { offerorId, fieldChanged, action, createdBy } = filters ?? {}

    return and(
      offerorId ? 
        Array.isArray(offerorId) 
          ? inArray(offerorHistoryTable.offerorId, offerorId)
          : eq(offerorHistoryTable.offerorId, offerorId) 
        : undefined,
      fieldChanged ? 
        Array.isArray(fieldChanged) 
          ? inArray(offerorHistoryTable.fieldChanged, fieldChanged)
          : eq(offerorHistoryTable.fieldChanged, fieldChanged) 
        : undefined,
      action ? 
        Array.isArray(action) 
          ? inArray(offerorHistoryTable.action, action)
          : eq(offerorHistoryTable.action, action) 
        : undefined,
      createdBy ? eq(offerorHistoryTable.createdBy, createdBy) : undefined,
    )
  }

  async getById(id: string, includeRelations?: {
    offeror?: boolean
    createdByUser?: boolean
  }): Promise<OfferorHistoryEntity | null> {
    const historyRecord = await this._context.query.offerorHistoryTable.findFirst({
      where: (history, { eq }) => eq(history.id, id),
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    return historyRecord ? buildOfferorHistory(historyRecord) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    includeRelations?: {
      offeror?: boolean
      createdByUser?: boolean
    }
    filters?: {
      offerorId?: string | string[]
      fieldChanged?: string | string[]
      action?: HistoryAction | HistoryAction[]
      createdBy?: string
    }
  }): Promise<OfferorHistoryEntity[]> {
    const { limit, offset, includeRelations, filters } = params

    const historyRecords = await this._context.query.offerorHistoryTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (history, { desc }) => desc(history.createdAt),
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    return historyRecords.map(buildOfferorHistory)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      offerorId?: string | string[]
      fieldChanged?: string | string[]
      action?: HistoryAction | HistoryAction[]
      createdBy?: string
    }
    includeRelations?: {
      offeror?: boolean
      createdByUser?: boolean
    }
  }): Promise<{
    historyRecords: OfferorHistoryEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const historyRecords = await this._context.query.offerorHistoryTable.findMany({
      limit: pageSize,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (history, { desc }) => [desc(history.createdAt)],
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    const totalCount = await this.count({ filters })

    return {
      historyRecords: historyRecords.map(buildOfferorHistory),
      totalCount,
    }
  }

  async listByOfferorId(params: {
    offerorId: string
    page: number
    pageSize: number
    includeRelations?: {
      offeror?: boolean
      createdByUser?: boolean
    }
  }): Promise<{
    historyRecords: OfferorHistoryEntity[]
    totalCount: number
  }> {
    return this.listPaginated({
      ...params,
      filters: { offerorId: params.offerorId }
    })
  }

  async count(params: {
    filters?: {
      offerorId?: string | string[]
      fieldChanged?: string | string[]
      action?: HistoryAction | HistoryAction[]
      createdBy?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(offerorHistoryTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: OfferorHistoryInput): Promise<OfferorHistoryEntity> {
    const [historyRecord] = await this._context.insert(offerorHistoryTable).values(data).returning()

    if (!historyRecord) {
      throw new Error('Error creating offeror history record')
    }

    return buildOfferorHistory(historyRecord)
  }

  async createMany(data: OfferorHistoryInsertInput[]): Promise<OfferorHistoryEntity[]> {
    const historyRecords = await this._context.insert(offerorHistoryTable).values(data).returning()

    return historyRecords.map(buildOfferorHistory)
  }

  async update(params: OfferorHistoryUpdateInput): Promise<OfferorHistoryEntity> {
    const [historyRecord] = await this._context
      .update(offerorHistoryTable)
      .set(params)
      .where(eq(offerorHistoryTable.id, params.id))
      .returning()

    if (!historyRecord) {
      throw new Error('Offeror history record not found')
    }

    return buildOfferorHistory(historyRecord)
  }
}
