import { dbClient, eq, ilike, and, inArray, sql, buildCenter } from 'database'
import { CenterGroup as CenterGroupEntity } from 'domain-clean/center-group/center-group.entity'
import { CenterStatus, DistributionChannel, Priority, Weekday, Region, Commune } from 'domain-clean/enums'

import {
  Center,
  CenterToCenterGroup,
  CenterGroup,
  centerConfigurationTable,
  centerGroupTable,
  centerToCenterGroupTable,
  centerTable,
  socialOrganizationTable,
} from '../schema'
import { calculatePagination } from '../utils/calculate-pagination'

type CenterGroupWithRelations = CenterGroup & {
  centerToCenterGroups?: (CenterToCenterGroup & { center: Center })[]
}

interface CenterGroupListFilters {
  search?: string
  distributionChannels?: DistributionChannel[]
  isActive?: boolean[]
}

export const buildCenterGroup = (data: CenterGroupWithRelations): CenterGroupEntity => {
  return new CenterGroupEntity({
    ...data,
    distributionChannel: data.distributionChannel as DistributionChannel,
    centers: data.centerToCenterGroups ? data.centerToCenterGroups.map((ctcg) => buildCenter(ctcg.center)) : [],
  })
}

export class CenterGroupRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: CenterGroupListFilters) {
    const { search, distributionChannels, isActive } = filters ?? {}

    return and(
      search ? ilike(centerGroupTable.name, `%${search}%`) : undefined,
      distributionChannels?.length
        ? inArray(centerGroupTable.distributionChannel, distributionChannels)
        : undefined,
      isActive?.length ? inArray(centerGroupTable.isActive, isActive) : undefined,
    )
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: CenterGroupListFilters
  }): Promise<CenterGroupEntity[]> {
    const { limit, offset, filters } = params
    const where = this.buildWhereClause(filters)

    const centerGroups = await this._context.query.centerGroupTable.findMany({
      where,
      limit,
      offset,
      with: {
        centerToCenterGroups: {
          with: {
            center: true,
          },
        },
      },
    })

    return centerGroups.map((centerGroup) => buildCenterGroup(centerGroup))
  }

  async count(params: { filters?: CenterGroupListFilters }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(centerGroupTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: CenterGroupListFilters
  }) {
    const { filters, page, pageSize } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const centerGroups = await this.list({ limit, offset, filters })
    const totalCount = await this.count({ filters })

    return { centerGroups, totalCount }
  }

  async delete(id: string): Promise<void> {
    const [centerGroup] = await this._context.delete(centerGroupTable).where(eq(centerGroupTable.id, id))
      .returning()

    if (!centerGroup) {
      throw new Error('Error deleting center group')
    }
  }

  async create(data: { name: string; distributionChannel: DistributionChannel }): Promise<CenterGroupEntity> {
    const [centerGroup] = await this._context
      .insert(centerGroupTable)
      .values({
        name: data.name,
        distributionChannel: data.distributionChannel,
        isActive: true,
      })
      .returning()

    if (!centerGroup) {
      throw new Error('Error creating center group')
    }

    return buildCenterGroup(centerGroup)
  }

  async update(
    id: string,
    data: { name: string; distributionChannel: DistributionChannel; isActive: boolean },
  ): Promise<CenterGroupEntity> {
    const [centerGroup] = await this._context
      .update(centerGroupTable)
      .set({
        name: data.name,
        distributionChannel: data.distributionChannel,
        isActive: data.isActive,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(centerGroupTable.id, id))
      .returning()

    if (!centerGroup) {
      throw new Error('Error updating center group')
    }

    return buildCenterGroup(centerGroup)
  }

  async listPaginatedCentersByGroup(params: {
    centerGroupId: string
    page: number
    pageSize: number
    search?: string
    status?: CenterStatus[]
    priority?: Priority[]
    pickedUpDays?: Weekday[]
    regions?: Region[]
    communes?: Commune[]
  }) {
    const {
      centerGroupId,
      page,
      pageSize,
      search,
      status,
      priority,
      pickedUpDays,
      regions,
      communes,
    } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const whereClause = and(
      eq(centerToCenterGroupTable.centerGroupId, centerGroupId),
      search
        ? sql`(
            ${centerTable.name} ILIKE ${`%${search}%`}
            OR ${socialOrganizationTable.name} ILIKE ${`%${search}%`}
            OR ${socialOrganizationTable.legalName} ILIKE ${`%${search}%`}
            OR ${socialOrganizationTable.displayId}::text ILIKE ${`%${search}%`}
          )`
        : undefined,
      status?.length ? inArray(centerTable.status, status) : undefined,
      priority?.length ? inArray(centerTable.priority, priority) : undefined,
      pickedUpDays?.length
        ? sql`EXISTS (
            SELECT 1
            FROM jsonb_each(${centerConfigurationTable.pickedUpDays}) AS day(key, value)
            WHERE value::boolean = TRUE
            AND key IN (${sql.join(pickedUpDays, sql`, `)})
          )`
        : undefined,
      regions?.length ? inArray(centerTable.region, regions) : undefined,
      communes?.length ? inArray(centerTable.commune, communes) : undefined,
    )

    const [{ count: totalCount }] = await this._context
      .select({ count: sql<number>`count(distinct ${centerTable.id})` })
      .from(centerTable)
      .innerJoin(centerToCenterGroupTable, eq(centerToCenterGroupTable.centerId, centerTable.id))
      .leftJoin(centerConfigurationTable, eq(centerConfigurationTable.centerId, centerTable.id))
      .leftJoin(socialOrganizationTable, eq(centerTable.socialOrganizationId, socialOrganizationTable.id))
      .where(whereClause)

    const centers = await this._context
      .select({
        center: centerTable,
        socialOrganization: socialOrganizationTable,
        centerConfiguration: centerConfigurationTable,
      })
      .from(centerTable)
      .innerJoin(centerToCenterGroupTable, eq(centerToCenterGroupTable.centerId, centerTable.id))
      .leftJoin(centerConfigurationTable, eq(centerConfigurationTable.centerId, centerTable.id))
      .leftJoin(socialOrganizationTable, eq(centerTable.socialOrganizationId, socialOrganizationTable.id))
      .where(whereClause)
      .limit(limit)
      .offset(offset)

    const mappedCenters = centers.map((row) =>
      buildCenter({
        ...row.center,
        centerConfiguration: row.centerConfiguration ?? undefined,
        socialOrganization: row.socialOrganization ?? undefined,
        centerToCenterGroups: [],
      }),
    )

    return {
      centers: mappedCenters,
      totalCount: Number(totalCount),
    }
  }
}
