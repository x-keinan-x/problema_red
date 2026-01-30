import { dbClient, buildCenter } from 'database'
import { dateStringToEndOfDayIso } from 'dates'
import { CenterSupplyRequest as CenterSupplyRequestEntity } from 'domain-clean/center-supply-request/center-supply-request.entity'
import { CenterSupplyRequestStatus, CenterSupplyRequestType, DistributionChannel } from 'domain-clean/enums'
import { and, eq, gte, ilike, inArray, lte, sql } from 'drizzle-orm'

import { centerSupplyRequestTable, CenterSupplyRequest, CenterSupplyRequestInput } from '../schema'
import { Center, centerTable } from '../schema/center'
import { CenterOffer } from '../schema/center-offer'
import { calculatePagination } from '../utils/calculate-pagination'
import { buildCenterOffer } from './center-offer.repository'

type CenterSupplyRequestWithRelations = CenterSupplyRequest & {
  center?: Center
  centerOffer?: CenterOffer
}

export const buildCenterSupplyRequest = (data: CenterSupplyRequestWithRelations): CenterSupplyRequestEntity => {
  return new CenterSupplyRequestEntity({
    ...data,
    status: data.status as CenterSupplyRequestStatus,
    center: data.center ? buildCenter(data.center) : null,
    type: data.type as CenterSupplyRequestType,
    channel: data.channel as DistributionChannel,
    centerOffer: data.centerOffer ? buildCenterOffer(data.centerOffer) : null,
  })
}

export class CenterSupplyRequestRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    types?: CenterSupplyRequestType[]
    centerIds?: string[]
    socialOrganizationId?: string
    status?: CenterSupplyRequestStatus
    from?: string
    until?: string
    searchTerm?: string
    withdrawalDate?: string
    requestIds?: string[]
  }) {
    const { types, centerIds, socialOrganizationId, status, from, until, searchTerm, withdrawalDate, requestIds } = filters ?? {}
    
    return and(
      types ? inArray(centerSupplyRequestTable.type, types) : undefined,
      centerIds ? inArray(centerSupplyRequestTable.centerId, centerIds) : undefined,
      socialOrganizationId ? sql`${centerSupplyRequestTable.centerId} IN (
        SELECT c.id
        FROM ${centerTable} c
        WHERE c.social_organization_id = ${socialOrganizationId}
      )` : undefined,
      status ? eq(centerSupplyRequestTable.status, status) : undefined,
      from ? gte(centerSupplyRequestTable.withdrawalDate, from) : undefined,
      until ? lte(centerSupplyRequestTable.withdrawalDate, dateStringToEndOfDayIso(until)) : undefined,
      searchTerm ? inArray(
        centerSupplyRequestTable.centerId,
        this._context
          .select({ id: centerTable.id })
          .from(centerTable)
          .where(ilike(centerTable.name, `%${searchTerm}%`)),
      ) : undefined,
      withdrawalDate ? sql`DATE(${centerSupplyRequestTable.withdrawalDate}) = DATE(${withdrawalDate})` : undefined,
      requestIds ? inArray(centerSupplyRequestTable.id, requestIds) : undefined,
    )
  }

  async create(data: CenterSupplyRequestInput): Promise<CenterSupplyRequestEntity> {
    const [centerSupplyRequest] = await this._context
      .insert(centerSupplyRequestTable)
      .values(data)
      .returning()

    if (!centerSupplyRequest) {
      throw new Error('Error creating center supply request')
    }

    return buildCenterSupplyRequest(centerSupplyRequest)
  }

  async update(id: string, data: Partial<CenterSupplyRequestInput>): Promise<CenterSupplyRequestEntity> {
    const [centerSupplyRequest] = await this._context
      .update(centerSupplyRequestTable)
      .set(data)
      .where(eq(centerSupplyRequestTable.id, id))
      .returning()

    if (!centerSupplyRequest) {
      throw new Error('Center supply request not found')
    }

    return buildCenterSupplyRequest(centerSupplyRequest)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      types?: CenterSupplyRequestType[]
      centerIds?: string[]
      socialOrganizationId?: string
      status?: CenterSupplyRequestStatus
      from?: string
      until?: string
      searchTerm?: string
      withdrawalDate?: string
      requestIds?: string[]
    }
    includeRelations?: {
      center?: boolean
      centerOffer?: boolean
    }
  }): Promise<CenterSupplyRequestEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const centerSupplyRequests = await this._context.query.centerSupplyRequestTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (csr, { desc }) => [desc(csr.createdAt)],
      with: {
        center: includeRelations?.center
          ? { with: { socialOrganization: true, centerToCenterGroups: true } }
          : undefined,
        centerOffer: includeRelations?.centerOffer
          ? { with: { offer: { with: { offerItems: true } } } }
          : undefined,
      },
    })

    return centerSupplyRequests.map((csr) => buildCenterSupplyRequest(csr))
  }

  async count(params: {
    filters?: {
      types?: CenterSupplyRequestType[]
      centerIds?: string[]
      socialOrganizationId?: string
      status?: CenterSupplyRequestStatus
      from?: string
      until?: string
      searchTerm?: string
      withdrawalDate?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(centerSupplyRequestTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      types?: CenterSupplyRequestType[]
      centerIds?: string[]
      socialOrganizationId?: string
      status?: CenterSupplyRequestStatus
      from?: string
      until?: string
      searchTerm?: string
      withdrawalDate?: string
    }
    includeRelations?: {
      center?: boolean
      centerOffer?: boolean
    }
  }): Promise<{
    centerSupplyRequests: CenterSupplyRequestEntity[]
    totalCount: number
  }> {
    const { filters, page, pageSize, includeRelations } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const centerSupplyRequests = await this.list({ limit, offset, filters, includeRelations })
    const totalCount = await this.count({ filters })

    return { centerSupplyRequests, totalCount }
  }
}
