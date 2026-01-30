import {
  and,
  asc,
  buildCenter,
  buildDescription,
  dbClient,
  desc,
  eq,
  gte,
  ilike,
  inArray,
  isNull,
  lte,
  or,
  sql,
} from 'database'
import {
  type Commune,
  Priority,
  type Region,
  type SocialOrganizationDisabledReason,
  type SocialOrganizationResolutionNumber,
  SocialOrganizationStatus,
  SocialOrganizationType,
} from 'domain-clean/enums'
import { SocialOrganization as SocialOrganizationEntity } from 'domain-clean/social-organization/social-organization.entity'

import {
  type Center,
  type Description,
  type SocialOrganization,
  type SocialOrganizationInput,
  socialOrganizationTable,
} from '../schema'

type SocialOrganizationWithRelations = SocialOrganization & {
  centers?: Center[] | null
  description?: Description | null
}

export const buildSocialOrganization = (
  data: SocialOrganizationWithRelations,
): SocialOrganizationEntity => {
  return new SocialOrganizationEntity({
    ...data,
    centers: data.centers ? data.centers.map(buildCenter) : null,
    description: data.description ? buildDescription(data.description) : null,
    region: data.region as Region | null,
    commune: data.commune as Commune | null,
    type: data.type as SocialOrganizationType,
    status: data.status as SocialOrganizationStatus,
    disabledReason: data.disabledReason as SocialOrganizationDisabledReason | null,
    resolutionNumber: data.resolutionNumber as SocialOrganizationResolutionNumber | null,
    priority: data.priority as Priority,
  })
}
const SOCIAL_ORGANIZATION_SORT_COLUMNS = {
  inclusionDate: socialOrganizationTable.inclusionDate,
  name: socialOrganizationTable.name,
  displayId: socialOrganizationTable.displayId,
  rut: socialOrganizationTable.rut,
}

type SocialOrganizationSortColumn = keyof typeof SOCIAL_ORGANIZATION_SORT_COLUMNS

export class SocialOrganizationRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string
    status?: SocialOrganizationStatus[]
    descriptionIds?: string[]
    types?: SocialOrganizationType[]
    communes?: Commune[]
    regions?: Region[]
    from?: string
    until?: string
  }) {
    const { search, status, descriptionIds, types, communes, regions, from, until } = filters ?? {}
    const sanitizedSearch = search ? search.replace(/\./g, '') : undefined

    return and(
      isNull(socialOrganizationTable.deletedAt),
      search
        ? or(
            ilike(socialOrganizationTable.name, `%${search}%`),
            ilike(socialOrganizationTable.legalName, `%${search}%`),
            ilike(sql`${socialOrganizationTable.displayId}::text`, `%${search}%`),
            ilike(sql`REPLACE(${socialOrganizationTable.rut}, '.', '')`, `%${sanitizedSearch}%`),
          )
        : undefined,
      status && status.length > 0 ? inArray(socialOrganizationTable.status, status) : undefined,
      descriptionIds && descriptionIds.length > 0
        ? inArray(socialOrganizationTable.descriptionId, descriptionIds)
        : undefined,
      types && types.length > 0 ? inArray(socialOrganizationTable.type, types) : undefined,
      communes && communes.length > 0
        ? inArray(socialOrganizationTable.commune, communes)
        : undefined,
      regions && regions.length > 0 ? inArray(socialOrganizationTable.region, regions) : undefined,
      from ? gte(socialOrganizationTable.inclusionDate, from) : undefined,
      until ? lte(socialOrganizationTable.inclusionDate, until) : undefined,
    )
  }

  private buildOrderByClause(filters?: { sortBy?: string; sortDirection?: 'asc' | 'desc' }) {
    const { sortBy, sortDirection } = filters ?? {}

    const key = sortBy as SocialOrganizationSortColumn | undefined
    const column = key ? SOCIAL_ORGANIZATION_SORT_COLUMNS[key] : undefined

    if (!column) {
      return desc(socialOrganizationTable.createdAt)
    }

    return sortDirection === 'asc' ? asc(column) : desc(column)
  }

  async create(data: SocialOrganizationInput): Promise<SocialOrganizationEntity> {
    const [socialOrganization] = await this._context
      .insert(socialOrganizationTable)
      .values({
        ...data,
        priority: data.priority ?? Priority.NORMAL,
        type: data.type ?? SocialOrganizationType.NORMAL,
        status: data.status ?? SocialOrganizationStatus.ENABLED,
      })
      .returning()

    if (!socialOrganization) {
      throw new Error('Error creating social organization')
    }

    return buildSocialOrganization(socialOrganization)
  }

  async getById(id: string): Promise<SocialOrganizationEntity> {
    const socialOrganization = await this._context.query.socialOrganizationTable.findFirst({
      where: eq(socialOrganizationTable.id, id),
      with: {
        description: true,
      },
    })

    if (!socialOrganization) {
      throw new Error('Social organization not found')
    }

    return buildSocialOrganization(socialOrganization)
  }

  async findByRut(rut: string): Promise<SocialOrganizationEntity | null> {
    const socialOrganization = await this._context.query.socialOrganizationTable.findFirst({
      where: eq(socialOrganizationTable.rut, rut),
    })

    return socialOrganization ? buildSocialOrganization(socialOrganization) : null
  }

  async createDraft(data: { rut: string; name: string }): Promise<SocialOrganizationEntity> {
    const [socialOrganization] = await this._context
      .insert(socialOrganizationTable)
      .values({
        rut: data.rut,
        name: data.name,
        status: SocialOrganizationStatus.PENDING_APPROVAL,
        type: SocialOrganizationType.NORMAL,
        priority: Priority.NORMAL,
      })
      .returning()

    if (!socialOrganization) {
      throw new Error('Error creating draft social organization')
    }

    return buildSocialOrganization(socialOrganization)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      types?: SocialOrganizationType[]
      status?: SocialOrganizationStatus[]
      communes?: Commune[]
      regions?: Region[]
      descriptionIds?: string[]
    }
  }): Promise<SocialOrganizationEntity[]> {
    const { limit, offset, filters } = params

    const socialOrganizations = await this._context.query.socialOrganizationTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (socialOrganization, { desc }) => desc(socialOrganization.createdAt),
    })

    return socialOrganizations.map((socialOrganization) =>
      buildSocialOrganization(socialOrganization),
    )
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      status?: SocialOrganizationStatus[]
      descriptionIds?: string[]
      types?: SocialOrganizationType[]
      communes?: Commune[]
      regions?: Region[]
      from?: string
      until?: string
      sortBy?: string
      sortDirection?: 'asc' | 'desc'
    }
  }): Promise<{
    socialOrganizations: SocialOrganizationEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const limit = pageSize
    const offset = (page - 1) * pageSize

    const where = this.buildWhereClause(filters)

    const orderBy = this.buildOrderByClause(filters)

    const socialOrganizations = await this._context.query.socialOrganizationTable.findMany({
      where,
      with: {
        centers: true,
        description: true,
      },
      limit,
      offset,
      orderBy,
    })
    const [{ count: totalCount }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(socialOrganizationTable)
      .where(this.buildWhereClause(filters))

    return {
      socialOrganizations: socialOrganizations.map(buildSocialOrganization),
      totalCount: Number(totalCount),
    }
  }

  async count(params: {
    filters?: {
      search?: string
      types?: SocialOrganizationType[]
      status?: SocialOrganizationStatus[]
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(socialOrganizationTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async update(
    params: Partial<SocialOrganizationInput> & { id: string },
  ): Promise<SocialOrganizationEntity> {
    const socialOrganization = await this._context
      .update(socialOrganizationTable)
      .set(params)
      .where(eq(socialOrganizationTable.id, params.id))
      .returning()

    if (!socialOrganization.length) {
      throw new Error('Error updating social organization')
    }

    return buildSocialOrganization(socialOrganization[0])
  }

  async softDelete(
    id: string,
    data: { deletedBy?: string | null; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(socialOrganizationTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy || null,
        deletedReason: data.deletedReason || null,
      })
      .where(eq(socialOrganizationTable.id, id))
      .returning()

    if (!result.length) {
      throw new Error('Error deleting social organization')
    }

    return result.length > 0
  }
}
