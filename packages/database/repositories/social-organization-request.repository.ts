import { and, eq, ilike, sql, gte, lte, inArray } from 'database'
import { dateStringToEndOfDayIso } from 'dates'
import {
  SocialOrganizationRequestStatus,
  ApplicantRelationWithOS,
  BeneficiariesRange,
  Commune,
  SocialOrganizationType,
  Region,
  SocialOrganizationActivityType,
  SocialOrganizationRequestRejectionReason,
} from 'domain-clean/enums'
import { SocialOrganizationRequest as SocialOrganizationRequestEntity } from 'domain-clean/social-organization-request/social-organization-request.entity'

import { dbClient } from '../db-client'
import {
  socialOrganizationRequestTable,
  SocialOrganizationRequest,
  SocialOrganizationRequestInput,
  User,
} from '../schema'
import { buildUser } from './user.repository'

type SocialOrganizationRequestWithRelations = SocialOrganizationRequest & {
  assignedUser?: User | null
}

export const buildSocialOrganizationRequest = (data: SocialOrganizationRequestWithRelations): SocialOrganizationRequestEntity => {
  return new SocialOrganizationRequestEntity({
    ...data,
    status: data.status as SocialOrganizationRequestStatus,
    applicantRelationWithOS: data.applicantRelationWithOS as ApplicantRelationWithOS,
    beneficiariesRange: data.beneficiariesRange as BeneficiariesRange,
    operatingCommunes: data.operatingCommunes as Commune[],
    socialOrganizationType: data.socialOrganizationType as SocialOrganizationType,
    socialOrganizationCommune: data.socialOrganizationCommune as Commune,
    socialOrganizationActivityType: data.socialOrganizationActivityType ? data.socialOrganizationActivityType as SocialOrganizationActivityType : undefined,
    socialOrganizationRegion: data.socialOrganizationRegion as Region,
    assignedUser: data.assignedUser ? buildUser(data.assignedUser) : null,
    rejectionReason: data.rejectionReason as SocialOrganizationRequestRejectionReason,
  })
}

export class SocialOrganizationRequestRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string
    status?: SocialOrganizationRequestStatus[]
    from?: string
    until?: string
    assignedTo?: string | null
  }) {
    const { search, status, from, until, assignedTo } = filters ?? {}

    return and(
      search
        ? ilike(
            sql`concat(${socialOrganizationRequestTable.socialOrganizationLegalName}, ' ', ${socialOrganizationRequestTable.socialOrganizationRut}, ' ', ${socialOrganizationRequestTable.applicantName}, ' ', ${socialOrganizationRequestTable.applicantFirstLastName})`,
            `%${search}%`,
          )
        : undefined,
      status && status.length > 0
        ? inArray(socialOrganizationRequestTable.status, status)
        : undefined,
      from ? gte(socialOrganizationRequestTable.createdAt, from) : undefined,
      until
        ? lte(socialOrganizationRequestTable.createdAt, dateStringToEndOfDayIso(until))
        : undefined,
      assignedTo !== undefined
        ? assignedTo === null
          ? sql`${socialOrganizationRequestTable.assignedTo} IS NULL`
          : eq(socialOrganizationRequestTable.assignedTo, assignedTo)
        : undefined,
    )
  }

  async create(
    data: Omit<SocialOrganizationRequestInput, 'id' | 'createdAt' | 'updatedAt' | 'requestNumber'>,
  ): Promise<SocialOrganizationRequestEntity> {
    const [socialOrganizationRequest] = await this._context
      .insert(socialOrganizationRequestTable)
      .values(data)
      .returning()

    if (!socialOrganizationRequest) {
      throw new Error('Error creating social organization request')
    }

    return buildSocialOrganizationRequest(socialOrganizationRequest)
  }

  async update(
    id: string,
    data: Partial<SocialOrganizationRequestInput>,
  ): Promise<SocialOrganizationRequestEntity> {
    const socialOrganizationRequest = await this._context
      .update(socialOrganizationRequestTable)
      .set({
        ...data,
      })
      .where(eq(socialOrganizationRequestTable.id, id))
      .returning()

    if (!socialOrganizationRequest) {
      throw new Error('Social organization request not found')
    }

    return buildSocialOrganizationRequest(socialOrganizationRequest[0])
  }

  async getById(id: string): Promise<SocialOrganizationRequestEntity | null> {
    const socialOrganizationRequest = await this._context.query.socialOrganizationRequestTable.findFirst(
      {
        where: eq(socialOrganizationRequestTable.id, id),
        with: {
          assignedUser: true,
        },
      },
    )

    return socialOrganizationRequest
      ? buildSocialOrganizationRequest(socialOrganizationRequest)
      : null
  }

  async findByRequestNumber(
    requestNumber: number,
  ): Promise<SocialOrganizationRequestEntity | null> {
    const socialOrganizationRequest = await this._context.query.socialOrganizationRequestTable.findFirst(
      {
        where: eq(socialOrganizationRequestTable.requestNumber, requestNumber),
      },
    )

    return socialOrganizationRequest
      ? buildSocialOrganizationRequest(socialOrganizationRequest)
      : null
  }

  async list(params: {
    limit?: number
    offset?: number
    includeRelations?: {
      assignedUser?: boolean
    }
    filters?: {
      search?: string
      status?: SocialOrganizationRequestStatus[]
      from?: string
      until?: string
      assignedTo?: string | null
    }
  }): Promise<SocialOrganizationRequestEntity[]> {
    const { limit, offset, includeRelations, filters } = params

    const data = await this._context.query.socialOrganizationRequestTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (fields, operators) => operators.desc(fields.createdAt),
      with: {
        assignedUser: includeRelations?.assignedUser ? true : undefined,
      },
    })

    return data.map(buildSocialOrganizationRequest)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    includeRelations?: {
      assignedUser?: boolean
    }
    filters?: {
      search?: string
      status?: SocialOrganizationRequestStatus[]
      from?: string
      until?: string
      assignedTo?: string | null
    }
  }): Promise<{
    socialOrganizationsRequests: SocialOrganizationRequestEntity[]
    totalCount: number
  }> {
    const { page, pageSize, includeRelations, filters } = params
    const offset = (page - 1) * pageSize

    const socialOrganizationsRequests = await this.list({
      limit: pageSize,
      offset,
      includeRelations,
      filters,
    })

    const [{ count: totalCount }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(socialOrganizationRequestTable)
      .where(this.buildWhereClause(filters))

    return {
      socialOrganizationsRequests,
      totalCount: Number(totalCount),
    }
  }
}