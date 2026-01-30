import { dbClient, buildUser, buildExitDispatchGuide, sql, and, eq } from 'database'
import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'
import { ExitRecoveryRateExemptionRequest as ExitRecoveryRateExemptionRequestEntity } from 'domain-clean/exit-recovery-rate-exemption-request/exit-recovery-rate-exemption-request.entity'

import { exitRecoveryRateExemptionRequestTable, ExitRecoveryRateExemptionRequest, ExitDispatchGuide, User, ExitRecoveryRateExemptionRequestInput, exitDispatchGuideTable } from '../schema'
import { calculatePagination } from '../utils'

type ExitRecoveryRateExemptionRequestWithRelations = ExitRecoveryRateExemptionRequest & {
  createdByUser?: User | null
  exitDispatchGuide?: ExitDispatchGuide | null
}

export const buildExitRecoveryRateExemptionRequest = (data: ExitRecoveryRateExemptionRequestWithRelations): ExitRecoveryRateExemptionRequestEntity => {  
  return new ExitRecoveryRateExemptionRequestEntity({
    ...data,
    status: data.status as RecoveryRateExemptionRequestStatus,
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
    exitDispatchGuide: data.exitDispatchGuide ? buildExitDispatchGuide(data.exitDispatchGuide) : null,
  })
}

export class ExitRecoveryRateExemptionRequestRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: ExitRecoveryRateExemptionRequestInput) {
    const [exitRecoveryRateExemptionRequest] = await this._context
      .insert(exitRecoveryRateExemptionRequestTable)
      .values(data)
      .returning()

    return buildExitRecoveryRateExemptionRequest(exitRecoveryRateExemptionRequest)
  }

  async update(id: string, data: Partial<ExitRecoveryRateExemptionRequestInput>) {
    const [exitRecoveryRateExemptionRequest] = await this._context
      .update(exitRecoveryRateExemptionRequestTable)
      .set(data)
      .where(eq(exitRecoveryRateExemptionRequestTable.id, id))
      .returning()

    return buildExitRecoveryRateExemptionRequest(exitRecoveryRateExemptionRequest)
  }

  private buildWhereClause(filters?: {
    search?: string
  }) {
    const { search } = filters ?? {}

    return and(
      search ? sql`EXISTS (
        SELECT 1 FROM ${exitDispatchGuideTable} edg
        WHERE edg.id = ${exitRecoveryRateExemptionRequestTable.exitDispatchGuideId}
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
      exitDispatchGuide?: boolean
    }
  }): Promise<ExitRecoveryRateExemptionRequestEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const exitRecoveryRateExemptionRequests = await this._context.query.exitRecoveryRateExemptionRequestTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (dc, { desc }) => [desc(dc.createdAt)],
      with: {
        createdByUser: includeRelations?.createdByUser ? true : undefined,
        exitDispatchGuide: includeRelations?.exitDispatchGuide
          ? {
              with: {
                center: true,
              },
            } : undefined,
      },
    })

    return exitRecoveryRateExemptionRequests.map((erc) => buildExitRecoveryRateExemptionRequest(erc))
  }

  async count(params: {
    filters?: {
      search?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(exitRecoveryRateExemptionRequestTable)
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
      exitDispatchGuide?: boolean
    }
  }): Promise<{
    exitRecoveryRateExemptionRequests: ExitRecoveryRateExemptionRequestEntity[]
    totalCount: number
  }> {
    const { filters, includeRelations, page, pageSize } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const exitRecoveryRateExemptionRequests = await this.list({ limit, offset, filters, includeRelations })
    const totalCount = await this.count({ filters })

    return { exitRecoveryRateExemptionRequests, totalCount }
  }

  async getById(id: string): Promise<ExitRecoveryRateExemptionRequestEntity | null> {
    const exitRecoveryRateExemptionRequest = await this._context.query.exitRecoveryRateExemptionRequestTable.findFirst({
      where: eq(exitRecoveryRateExemptionRequestTable.id, id),
      with: {
        createdByUser: true,
        exitDispatchGuide: {
          with: {
            center: true,
          },
        },
      },
    })

    return exitRecoveryRateExemptionRequest ? buildExitRecoveryRateExemptionRequest(exitRecoveryRateExemptionRequest) : null
  }
}
