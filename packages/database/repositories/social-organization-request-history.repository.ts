import { dbClient, eq, sql, and, inArray } from 'database'
import { HistoryAction } from 'domain-clean/enums'
import { SocialOrganizationRequestHistory as SocialOrganizationRequestHistoryEntity } from 'domain-clean/social-organization-request-history/social-organization-request-history.entity'

import { 
  socialOrganizationRequestHistoryTable, 
  SocialOrganizationRequestHistory as SocialOrganizationRequestHistorySchema,
  SocialOrganizationRequestHistoryInsertInput,
  SocialOrganizationRequestHistoryUpdateInput,
  SocialOrganizationRequest,
  User
} from '../schema'
import { buildSocialOrganizationRequest } from './social-organization-request.repository'
import { buildUser } from './user.repository'

type SocialOrganizationRequestHistoryWithRelationsData = SocialOrganizationRequestHistorySchema & {
  socialOrganizationRequest?: SocialOrganizationRequest | null
  createdByUser?: User | null
}

export const buildSocialOrganizationRequestHistory = (data: SocialOrganizationRequestHistoryWithRelationsData): SocialOrganizationRequestHistoryEntity => {
  return new SocialOrganizationRequestHistoryEntity({
    ...data,
    action: data.action as HistoryAction,
    socialOrganizationRequest: data.socialOrganizationRequest ? buildSocialOrganizationRequest(data.socialOrganizationRequest) : null,
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
  })
}

export class SocialOrganizationRequestHistoryRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    socialOrganizationRequestId?: string | string[]
    fieldChanged?: string | string[]
    action?: HistoryAction | HistoryAction[]
    createdBy?: string
  }) {
    const { socialOrganizationRequestId, fieldChanged, action, createdBy } = filters ?? {}

    return and(
      socialOrganizationRequestId
        ? Array.isArray(socialOrganizationRequestId)
          ? inArray(socialOrganizationRequestHistoryTable.socialOrganizationRequestId, socialOrganizationRequestId)
          : eq(socialOrganizationRequestHistoryTable.socialOrganizationRequestId, socialOrganizationRequestId)
        : undefined,
      fieldChanged
        ? Array.isArray(fieldChanged)
          ? inArray(socialOrganizationRequestHistoryTable.fieldChanged, fieldChanged)
          : eq(socialOrganizationRequestHistoryTable.fieldChanged, fieldChanged)
        : undefined,
      action
        ? Array.isArray(action)
          ? inArray(socialOrganizationRequestHistoryTable.action, action)
          : eq(socialOrganizationRequestHistoryTable.action, action)
        : undefined,
      createdBy ? eq(socialOrganizationRequestHistoryTable.createdBy, createdBy) : undefined,
    )
  }

  async create(data: SocialOrganizationRequestHistoryInsertInput): Promise<SocialOrganizationRequestHistoryEntity> {
    const [historyRecord] = await this._context
      .insert(socialOrganizationRequestHistoryTable)
      .values(data)
      .returning()

    if (!historyRecord) {
      throw new Error('Error creating social organization request history record')
    }

    return buildSocialOrganizationRequestHistory(historyRecord)
  }

  async createMany(data: SocialOrganizationRequestHistoryInsertInput[]): Promise<SocialOrganizationRequestHistoryEntity[]> {
    if (data.length === 0) return []

    const historyRecords = await this._context
      .insert(socialOrganizationRequestHistoryTable)
      .values(data)
      .returning()

    return historyRecords.map(buildSocialOrganizationRequestHistory)
  }

  async getById(id: string): Promise<SocialOrganizationRequestHistoryEntity | null> {
    const [historyRecord] = await this._context
      .select()
      .from(socialOrganizationRequestHistoryTable)
      .where(eq(socialOrganizationRequestHistoryTable.id, id))
      .limit(1)

    return historyRecord ? buildSocialOrganizationRequestHistory(historyRecord) : null
  }

  async listBySocialOrganizationRequestId(params: {
    socialOrganizationRequestId: string
    page: number
    pageSize: number
    includeRelations?: {
      socialOrganizationRequest?: boolean
      createdByUser?: boolean
    }
  }): Promise<{ historyRecords: SocialOrganizationRequestHistoryEntity[]; totalCount: number }> {
    const { socialOrganizationRequestId, page, pageSize, includeRelations } = params
    const offset = (page - 1) * pageSize

    const whereClause = this.buildWhereClause({ socialOrganizationRequestId })

    const historyRecords = await this._context.query.socialOrganizationRequestHistoryTable.findMany({
      limit: pageSize,
      offset,
      where: whereClause,
      orderBy: (history, { desc }) => desc(history.createdAt),
      with: {
        socialOrganizationRequest: includeRelations?.socialOrganizationRequest ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    const countResult = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(socialOrganizationRequestHistoryTable)
      .where(whereClause)

    const totalCount = countResult[0]?.count ?? 0

    return {
      historyRecords: historyRecords.map(buildSocialOrganizationRequestHistory),
      totalCount,
    }
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      socialOrganizationRequestId?: string | string[]
      fieldChanged?: string | string[]
      action?: HistoryAction | HistoryAction[]
      createdBy?: string
    }
    includeRelations?: {
      socialOrganizationRequest?: boolean
      createdByUser?: boolean
    }
  }): Promise<{ historyRecords: SocialOrganizationRequestHistoryEntity[]; totalCount: number }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const whereClause = this.buildWhereClause(filters)

    const historyRecords = await this._context.query.socialOrganizationRequestHistoryTable.findMany({
      limit: pageSize,
      offset,
      where: whereClause,
      orderBy: (history, { desc }) => desc(history.createdAt),
      with: {
        socialOrganizationRequest: includeRelations?.socialOrganizationRequest ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    const countResult = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(socialOrganizationRequestHistoryTable)
      .where(whereClause)

    const totalCount = countResult[0]?.count ?? 0

    return {
      historyRecords: historyRecords.map(buildSocialOrganizationRequestHistory),
      totalCount,
    }
  }

  async update(id: string, data: SocialOrganizationRequestHistoryUpdateInput): Promise<SocialOrganizationRequestHistoryEntity> {
    const [historyRecord] = await this._context
      .update(socialOrganizationRequestHistoryTable)
      .set(data)
      .where(eq(socialOrganizationRequestHistoryTable.id, id))
      .returning()

    if (!historyRecord) {
      throw new Error('Social organization request history record not found')
    }

    return buildSocialOrganizationRequestHistory(historyRecord)
  }

  async delete(id: string): Promise<void> {
    await this._context
      .delete(socialOrganizationRequestHistoryTable)
      .where(eq(socialOrganizationRequestHistoryTable.id, id))
  }
}
