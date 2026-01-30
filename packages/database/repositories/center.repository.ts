import {
  dbClient,
  eq,
  ilike,
  and,
  isNull,
  inArray,
  arrayOverlaps,
  sql,
  buildSocialOrganization,
  buildCenterContact,
  buildUser,
  buildCenterInventoryItem,
  buildCenterToCenterGroup,
  asc,
  desc,
} from 'database'
import { Center as CenterEntity } from 'domain-clean/center/center.entity'
import {
  CenterStatus,
  Priority,
  PickupFrequency,
  Commune,
  Region,
  DistributionChannel,
  Weekday,
} from 'domain-clean/enums'

import { SocialOrganization, socialOrganizationTable } from '../schema'
import { CenterInput, centerTable, type Center } from '../schema/center'
import { CenterConfiguration, centerConfigurationTable } from '../schema/center-configuration'
import { CenterContact } from '../schema/center-contact'
import { CenterInventoryItem } from '../schema/center-inventory-item'
import { CenterToCenterGroup, centerToCenterGroupTable } from '../schema/center-to-center-group'
import { Family } from '../schema/family'
import { OperationDay } from '../schema/operation-day'
import { OperationDayMealTypeDetail } from '../schema/operation-day-meal-type-detail'
import { OperationDayNonFoodDetail } from '../schema/operation-day-non-food-detail'
import { User } from '../schema/user'
import { UserToCenter } from '../schema/user-to-center'
import { calculatePagination } from '../utils/calculate-pagination'
import { buildCenterConfiguration } from './center-configuration.repository'

type UserToCenterWithUser = UserToCenter & {
  user: User
}

type CenterWithRelations = Center & {
  socialOrganization?: SocialOrganization
  centerContacts?: CenterContact[]
  centerInventoryItems?: CenterInventoryItem[]
  centerConfiguration?: CenterConfiguration & {
    operationDays?: (OperationDay & {
      mealTypeDetails?: OperationDayMealTypeDetail[]
      nonFoodDetails?: (OperationDayNonFoodDetail & {
        family?: Family
      })[]
    })[]
  }
  userToCenters?: UserToCenterWithUser[]
  centerToCenterGroups?: CenterToCenterGroup[]
}

interface CenterListFilters {
  search?: string
  socialOrganizationId?: string | { in: string[] }
  status?: CenterStatus[]
  priority?: Priority[]
  acceptsSeals?: boolean
  appliesOverstock?: boolean
  pickedUpDays?: Weekday[]
  communes?: Commune[]
  regions?: Region[]
  channels?: DistributionChannel[]
  pendingModifications?: boolean
  excludeCenterGroupId?: string
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
}

const CENTER_SORT_COLUMNS = {
  id: centerTable.id,
  name: centerTable.name,
  description: centerTable.description,
  displayId: centerTable.displayId,
  socialOrganizationName: socialOrganizationTable.name,
  socialOrganizationLegalName: socialOrganizationTable.legalName,
  socialOrganizationDisplayId: socialOrganizationTable.displayId,
} as const
type CenterSortColumn = keyof typeof CENTER_SORT_COLUMNS
const isCenterSortColumn = (value: string): value is CenterSortColumn => {
  return value in CENTER_SORT_COLUMNS
}

export const buildCenter = (data: CenterWithRelations): CenterEntity => {
  return new CenterEntity({
    ...data,
    status: data.status as CenterStatus,
    priority: data.priority as Priority,
    commune: data.commune as Commune,
    region: data.region as Region,
    pickupFrequency: data.pickupFrequency as PickupFrequency,
    centerContacts: data.centerContacts ? data.centerContacts.map(buildCenterContact) : [],
    centerInventoryItems: data.centerInventoryItems
      ? data.centerInventoryItems.map(buildCenterInventoryItem)
      : [],
    centerUsers: data.userToCenters
      ? data.userToCenters.map((userToCenter) => buildUser(userToCenter.user))
      : [],
    socialOrganization: data.socialOrganization
      ? buildSocialOrganization(data.socialOrganization)
      : null,
    centerConfiguration: data.centerConfiguration
      ? buildCenterConfiguration(data.centerConfiguration)
      : null,
    centerToCenterGroups: data.centerToCenterGroups ? data.centerToCenterGroups.map(buildCenterToCenterGroup) : [],
  })
}

export class CenterRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: CenterListFilters) {
    const {
      search,
      socialOrganizationId,
      status,
      priority,
      appliesOverstock,
      pickedUpDays,
      communes,
      regions,
      acceptsSeals,
      channels,
      excludeCenterGroupId,
    } = filters ?? {}

    const socialOrganizationIdCondition = socialOrganizationId
      ? typeof socialOrganizationId === 'string'
        ? eq(centerTable.socialOrganizationId, socialOrganizationId)
        : inArray(centerTable.socialOrganizationId, socialOrganizationId.in)
      : undefined

    const excludeCenterGroupCondition = excludeCenterGroupId
      ? sql`NOT EXISTS (
          SELECT 1 FROM ${centerToCenterGroupTable}
          WHERE ${centerToCenterGroupTable.centerId} = ${centerTable.id}
          AND ${centerToCenterGroupTable.centerGroupId} = ${excludeCenterGroupId}
        )`
      : undefined

    return and(
      isNull(centerTable.deletedAt),
      search ? ilike(centerTable.name, `%${search}%`) : undefined,
      socialOrganizationIdCondition,
      status?.length ? inArray(centerTable.status, status) : undefined,
      priority?.length ? inArray(centerTable.priority, priority) : undefined,
      communes?.length ? inArray(centerTable.commune, communes) : undefined,
      regions?.length ? inArray(centerTable.region, regions) : undefined,
      pickedUpDays?.length
        ? sql`EXISTS (
              SELECT 1
              FROM jsonb_each(${centerConfigurationTable.pickedUpDays}) AS day(key, value)
              WHERE value::boolean = TRUE
              AND key NOT IN (${sql.join(pickedUpDays, sql`, `)})
            )`
        : undefined,
      appliesOverstock !== undefined
        ? inArray(centerTable.appliesOverstock, [appliesOverstock])
        : undefined,
      acceptsSeals !== undefined
        ? inArray(centerConfigurationTable.acceptsSeals, [acceptsSeals])
        : undefined,
      channels?.length
        ? sql`${arrayOverlaps(centerConfigurationTable.distributionChannels, channels)}`
        : undefined,
      excludeCenterGroupCondition,
    )
  }

  private buildOrderByClause(filters?: { sortBy?: string; sortDirection?: 'asc' | 'desc' }) {
    const sortBy = filters?.sortBy
    const sortDirection = filters?.sortDirection ?? 'desc'

    if (!sortBy || !isCenterSortColumn(sortBy)) {
      return [desc(centerTable.createdAt)]
    }

    const column = CENTER_SORT_COLUMNS[sortBy]

    return [sortDirection === 'asc' ? asc(column) : desc(column)]
  }

  async softDelete(
    id: string,
    data: {
      deletedBy?: string | null
      deletedReason?: string | null
    },
  ): Promise<boolean> {
    const result = await this._context
      .update(centerTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason,
      })
      .where(eq(centerTable.id, id))

    return result.rowCount && result.rowCount > 0 ? true : false
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy?: string | null; deletedReason?: string | null },
  ): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(centerTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason,
      })
      .where(and(inArray(centerTable.id, ids), isNull(centerTable.deletedAt)))

    return result.rowCount || 0
  }

  async getById(id: string): Promise<CenterEntity> {
    const center = await this._context.query.centerTable.findFirst({
      where: (center, { eq }) => eq(center.id, id),
      with: {
        centerConfiguration: {
          with: {
            beneficiaries: true,
            operationDays: {
              with: {
                mealTypeDetails: true,
                nonFoodDetails: {
                  with: {
                    family: true,
                  },
                },
              },
            },
          },
        },
        centerContacts: true,
        centerInventoryItems: {
          with: {
            warehouseInventoryItem: {
              with: {
                SKU: {
                  with: {
                    internalSkuDetail: true,
                    product: true,
                  },
                },
              },
            },
          },
        },
        userToCenters: {
          with: {
            user: true,
          },
        },
      },
    })

    if (!center) {
      throw new Error('Center not found')
    }

    if (center.centerInventoryItems && center.centerInventoryItems.length > 0) {
      const familyIds = center.centerInventoryItems
        .map((item) => item.warehouseInventoryItem?.SKU?.product?.familyId)
        .filter((id): id is string => id !== undefined && id !== null)

      if (familyIds.length > 0) {
        const uniqueFamilyIds = familyIds.filter((id, index) => familyIds.indexOf(id) === index)
        const families = await this._context.query.familyTable.findMany({
          where: (family, { inArray }) => inArray(family.id, uniqueFamilyIds),
        })

        const familiesMap = new Map(families.map((f) => [f.id, f]))

        center.centerInventoryItems = center.centerInventoryItems.map((item) => {
          if (item.warehouseInventoryItem?.SKU?.product) {
            const product = item.warehouseInventoryItem.SKU.product as typeof item.warehouseInventoryItem.SKU.product & {
              family?: Family
            }
            const familyId = product.familyId
            const family = familiesMap.get(familyId)
            if (family) {
              product.family = family
            }
          }
          
          return item
        })
      }
    }

    return buildCenter(center)
  }

  async getIdsBySocialOrganizationId(socialOrganizationId: string): Promise<string[]> {
    const centers = await this._context
      .select({ id: centerTable.id })
      .from(centerTable)
      .where(
        and(
          eq(centerTable.socialOrganizationId, socialOrganizationId),
          isNull(centerTable.deletedAt),
        ),
      )

    return centers.map((center) => center.id)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: CenterListFilters
    includeRelations?: {
      socialOrganization?: boolean
      centerContacts?: boolean
      centerConfiguration?: boolean
    }
  }): Promise<CenterEntity[]> {
    const { limit, offset, filters, includeRelations } = params
    const { socialOrganization, centerContacts, centerConfiguration } = includeRelations ?? {}
    const where = this.buildWhereClause(filters)
    let query = this._context
      .select()
      .from(centerTable)
      .leftJoin(centerConfigurationTable, eq(centerConfigurationTable.centerId, centerTable.id))
      .leftJoin(
        socialOrganizationTable,
        eq(socialOrganizationTable.id, centerTable.socialOrganizationId),
      )
      .where(where)
      .$dynamic()

    if (limit !== undefined) {
      query = query.limit(limit)
    }

    if (offset !== undefined) {
      query = query.offset(offset)
    }

    const centers = await query.orderBy(...this.buildOrderByClause(filters))

    const ids = centers.map((c) => c.centers.id)
    const detailedCenters = await this._context.query.centerTable.findMany({
      where: (center, { inArray }) => inArray(center.id, ids),
      with: {
        socialOrganization: socialOrganization ? true : undefined,
        centerContacts: centerContacts ? true : undefined,
        centerConfiguration: centerConfiguration ? true : undefined,
      },
    })

    return detailedCenters.map((center) => buildCenter(center))
  }

  async count(params: {
    filters?: {
      search?: string
      socialOrganizationId?: string | { in: string[] }
      status?: CenterStatus[]
      priority?: Priority[]
      acceptsSeals?: boolean
      appliesOverstock?: boolean
      pickedUpDays?: Weekday[]
      commune?: Commune[]
      region?: Region[]
      channels?: DistributionChannel[]
      pendingModifications?: boolean
      excludeCenterGroupId?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(distinct ${centerTable.id})` })
      .from(centerTable)
      .leftJoin(centerConfigurationTable, eq(centerConfigurationTable.centerId, centerTable.id))
      .leftJoin(
        socialOrganizationTable,
        eq(socialOrganizationTable.id, centerTable.socialOrganizationId),
      )
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: CenterInput): Promise<CenterEntity> {
    const [center] = await this._context.insert(centerTable).values(data).returning()

    if (!center) {
      throw new Error('Error creating center')
    }

    return buildCenter(center)
  }

  async update(params: { id: string } & Partial<CenterInput>): Promise<CenterEntity> {
    const { id, ...updateData } = params

    await this._context
      .update(centerTable)
      .set({
        ...updateData,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(centerTable.id, id))

    const center = await this._context.query.centerTable.findFirst({
      where: (center, { eq }) => eq(center.id, id),
      with: {
        centerConfiguration: {
          with: {
            beneficiaries: true,
            operationDays: {
              with: {
                mealTypeDetails: true,
              },
            },
          },
        },
      },
    })

    if (!center) {
      throw new Error('Center not found')
    }

    return buildCenter(center)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      socialOrganizationId?: string | { in: string[] }
      status?: CenterStatus[]
      priority?: Priority[]
      acceptsSeals?: boolean
      appliesOverstock?: boolean
      pickedUpDays?: Weekday[]
      communes?: Commune[]
      regions?: Region[]
      channels?: DistributionChannel[]
      pendingModifications?: boolean
      sortBy?: string
      sortDirection?: 'asc' | 'desc'
    }
    includeRelations?: {
      socialOrganization?: boolean
      centerContacts?: boolean
      centerConfiguration?: boolean
    }
  }) {
    const { filters, includeRelations, page, pageSize } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const centers = await this.list({ limit, offset, filters, includeRelations })
    const totalCount = await this.count({ filters })

    return { centers, totalCount }
  }
}
