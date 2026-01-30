import { dbClient, buildUser, buildEntryDispatchGuide, and, sql, eq } from 'database'
import { EntryRecoveryRateExemptionRequest as EntryRecoveryRateExemptionRequestEntity } from 'domain-clean/entry-recovery-rate-exemption-request/entry-recovery-rate-exemption-request.entity'
import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'

import { entryRecoveryRateExemptionRequestTable, EntryRecoveryRateExemptionRequest, EntryDispatchGuide, User, EntryRecoveryRateExemptionRequestInput, entryDispatchGuideTable } from '../schema'
import { calculatePagination } from '../utils'

type EntryRecoveryRateExemptionRequestWithRelations = EntryRecoveryRateExemptionRequest & {
  createdByUser?: User | null
  entryDispatchGuide?: EntryDispatchGuide | null
}

export const buildEntryRecoveryRateExemptionRequest = (data: EntryRecoveryRateExemptionRequestWithRelations): EntryRecoveryRateExemptionRequestEntity => {  
  return new EntryRecoveryRateExemptionRequestEntity({
    ...data,
    status: data.status as RecoveryRateExemptionRequestStatus,
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
    entryDispatchGuide: data.entryDispatchGuide ? buildEntryDispatchGuide(data.entryDispatchGuide) : null,
  })
}

export class EntryRecoveryRateExemptionRequestRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: EntryRecoveryRateExemptionRequestInput) {
    const [entryRecoveryRateExemptionRequest] = await this._context
      .insert(entryRecoveryRateExemptionRequestTable)
      .values(data)
      .returning()

    return buildEntryRecoveryRateExemptionRequest(entryRecoveryRateExemptionRequest)
  }

  async update(id: string, data: Partial<EntryRecoveryRateExemptionRequestInput>) {
    const [entryRecoveryRateExemptionRequest] = await this._context
      .update(entryRecoveryRateExemptionRequestTable)
      .set(data)
      .where(eq(entryRecoveryRateExemptionRequestTable.id, id))
      .returning()

    return buildEntryRecoveryRateExemptionRequest(entryRecoveryRateExemptionRequest)
  }

  private buildWhereClause(filters?: {
    search?: string
  }) {
    const { search } = filters ?? {}

    return and(
      search ? sql`EXISTS (
        SELECT 1 FROM ${entryDispatchGuideTable} edg
        WHERE edg.id = ${entryRecoveryRateExemptionRequestTable.entryDispatchGuideId}
        AND edg.guide_number ILIKE ${`%${search}%`}
      )` : undefined,
    )
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
    }
    includeRelations?: {
      createdByUser?: boolean
      entryDispatchGuide?: boolean
    }
  }): Promise<EntryRecoveryRateExemptionRequestEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const entryRecoveryRateExemptionRequests = await this._context.query.entryRecoveryRateExemptionRequestTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (dc, { desc }) => [desc(dc.createdAt)],
      with: {
        createdByUser: includeRelations?.createdByUser ? true : undefined,
        entryDispatchGuide: includeRelations?.entryDispatchGuide
          ? {
              with: {
                offeror: true,
              },
            } : undefined,
      },
    })

    return entryRecoveryRateExemptionRequests.map((erc) => buildEntryRecoveryRateExemptionRequest(erc))
  }

  async count(params: {
    filters?: {
      search?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(entryRecoveryRateExemptionRequestTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
    }
    includeRelations?: {
      createdByUser?: boolean
      entryDispatchGuide?: boolean
    }
  }): Promise<{
    entryRecoveryRateExemptionRequests: EntryRecoveryRateExemptionRequestEntity[]
    totalCount: number
  }> {
    const { filters, includeRelations, page, pageSize } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const entryRecoveryRateExemptionRequests = await this.list({ limit, offset, filters, includeRelations })
    const totalCount = await this.count({ filters })

    return { entryRecoveryRateExemptionRequests, totalCount }
  }

  async getById(id: string): Promise<EntryRecoveryRateExemptionRequestEntity | null> {
    const entryRecoveryRateExemptionRequest = await this._context.query.entryRecoveryRateExemptionRequestTable.findFirst({
      where: (request, { eq }) => eq(request.id, id),
      with: {
        createdByUser: true,
        entryDispatchGuide: {
          with: {
            offeror: true,
            entryDispatchGuideItems: true,
          },
        },
      },
    })

    if (!entryRecoveryRateExemptionRequest) {
      return null
    }

    return buildEntryRecoveryRateExemptionRequest(entryRecoveryRateExemptionRequest)
  }
}
