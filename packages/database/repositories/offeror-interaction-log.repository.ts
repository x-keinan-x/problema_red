import { dbClient, eq, sql, and, isNull, inArray } from 'database'
import { InteractionType } from 'domain-clean/enums'
import { OfferorInteractionLog as OfferorInteractionLogEntity } from 'domain-clean/offeror-interaction-log/offeror-interaction-log.entity'

import { 
  offerorInteractionLogTable, 
  OfferorInteractionLog as OfferorInteractionLogSchema,
  OfferorInteractionLogInput, 
  OfferorInteractionLogUpdateInput,
  Offeror,
  User
} from '../schema'
import { buildOfferor } from './offeror.repository'
import { buildUser } from './user.repository'

type OfferorInteractionLogWithRelationsData = OfferorInteractionLogSchema & {
  offeror?: Offeror | null
  registeredByUser?: User | null
}

export const buildOfferorInteractionLog = (data: OfferorInteractionLogWithRelationsData): OfferorInteractionLogEntity => {
  return new OfferorInteractionLogEntity({
    ...data,
    interactionType: data.interactionType as InteractionType,
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
    registeredByUser: data.registeredByUser ? buildUser(data.registeredByUser) : null,
  })
}

export class OfferorInteractionLogRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    offerorId?: string | string[]
    interactionType?: InteractionType | InteractionType[]
    registeredBy?: string
    includeDeleted?: boolean
  }) {
    const { offerorId, interactionType, registeredBy, includeDeleted } = filters ?? {}

    return and(
      includeDeleted ? undefined : isNull(offerorInteractionLogTable.deletedAt),
      offerorId ? 
        Array.isArray(offerorId) 
          ? inArray(offerorInteractionLogTable.offerorId, offerorId)
          : eq(offerorInteractionLogTable.offerorId, offerorId) 
        : undefined,
      interactionType ? 
        Array.isArray(interactionType) 
          ? inArray(offerorInteractionLogTable.interactionType, interactionType)
          : eq(offerorInteractionLogTable.interactionType, interactionType) 
        : undefined,
      registeredBy ? eq(offerorInteractionLogTable.registeredBy, registeredBy) : undefined,
    )
  }

  async getById(id: string, includeRelations?: {
    offeror?: boolean
    registeredByUser?: boolean
  }): Promise<OfferorInteractionLogEntity | null> {
    const interactionLog = await this._context.query.offerorInteractionLogTable.findFirst({
      where: (log, { eq, isNull }) => and(eq(log.id, id), isNull(log.deletedAt)),
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
        registeredByUser: includeRelations?.registeredByUser ? true : undefined,
      },
    })

    return interactionLog ? buildOfferorInteractionLog(interactionLog) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    includeRelations?: {
      offeror?: boolean
      registeredByUser?: boolean
    }
    filters?: {
      offerorId?: string | string[]
      interactionType?: InteractionType | InteractionType[]
      registeredBy?: string
      includeDeleted?: boolean
    }
  }): Promise<OfferorInteractionLogEntity[]> {
    const { limit, offset, includeRelations, filters } = params

    const interactionLogs = await this._context.query.offerorInteractionLogTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (log, { desc }) => desc(log.createdAt),
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
        registeredByUser: includeRelations?.registeredByUser ? true : undefined,
      },
    })

    return interactionLogs.map(buildOfferorInteractionLog)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      offerorId?: string | string[]
      interactionType?: InteractionType | InteractionType[]
      registeredBy?: string
      includeDeleted?: boolean
    }
    includeRelations?: {
      offeror?: boolean
      registeredByUser?: boolean
    }
  }): Promise<{
    interactionLogs: OfferorInteractionLogEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const interactionLogs = await this._context.query.offerorInteractionLogTable.findMany({
      limit: pageSize,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (log, { desc }) => [desc(log.createdAt)],
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
        registeredByUser: includeRelations?.registeredByUser ? true : undefined,
      },
    })

    const totalCount = await this.count({ filters })

    return {
      interactionLogs: interactionLogs.map(buildOfferorInteractionLog),
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      offerorId?: string | string[]
      interactionType?: InteractionType | InteractionType[]
      registeredBy?: string
      includeDeleted?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(offerorInteractionLogTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: OfferorInteractionLogInput): Promise<OfferorInteractionLogEntity> {
    const [interactionLog] = await this._context.insert(offerorInteractionLogTable).values(data).returning()

    if (!interactionLog) {
      throw new Error('Error creating offeror interaction log')
    }

    return buildOfferorInteractionLog(interactionLog)
  }

  async update(params: OfferorInteractionLogUpdateInput): Promise<OfferorInteractionLogEntity> {
    const [interactionLog] = await this._context
      .update(offerorInteractionLogTable)
      .set({
        ...params,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(offerorInteractionLogTable.id, params.id))
      .returning()

    if (!interactionLog) {
      throw new Error('Offeror interaction log not found')
    }

    return buildOfferorInteractionLog(interactionLog)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(offerorInteractionLogTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorInteractionLogTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}
