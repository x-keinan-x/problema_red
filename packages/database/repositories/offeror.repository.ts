import {
  dbClient,
  eq,
  ilike,
  and,
  or,
  sql,
  inArray,
  isNull,
  arrayOverlaps,
  asc,
  desc,
} from 'database'
import {
  OfferorType,
  OfferorStatus,
  DistributionChannel,
  Region,
  Commune,
  OfferorDeliveryFrequency,
  OfferorStoreStatus,
} from 'domain-clean/enums'
import { Offeror as OfferorEntity } from 'domain-clean/offeror/offeror.entity'
import { onlyHyphenRut } from 'string'

import {
  offerorTable,
  Offeror,
  OfferorInput,
  OfferorStore,
  OfferorHistory,
  User,
  UserToOfferor,
} from '../schema'
import { buildOfferorHistory } from './offeror-history.repository'
import { buildOfferorStore } from './offeror-store.repository'
import { buildUser } from './user.repository'

type UserToOfferorWithUser = UserToOfferor & {
  user: User
}

type OfferorWithRelationsData = Offeror & {
  stores?: OfferorStore[] | null
  history?: OfferorHistory[] | null
  userToOfferors?: UserToOfferorWithUser[]
}

const OFFEROR_SORT_COLUMNS = {
  displayId: offerorTable.displayId,
  name: offerorTable.name,
  rut: offerorTable.rut,
  legalRepresentativeName: offerorTable.legalRepresentativeName,
  legalRepresentativeRut: offerorTable.legalRepresentativeRut,
}

type OfferorSortColumn = keyof typeof OFFEROR_SORT_COLUMNS

const isOfferorSortColumn = (value: string): value is OfferorSortColumn => {
  return value in OFFEROR_SORT_COLUMNS
}

export const buildOfferor = (data: OfferorWithRelationsData): OfferorEntity => {
  return new OfferorEntity({
    ...data,
    commune: data.commune as Commune | null,
    region: data.region as Region | null,
    type: data.type as OfferorType,
    status: data.status as OfferorStatus,
    deliveryFrequency: data.deliveryFrequency as OfferorDeliveryFrequency,
    distributionChannels: data.distributionChannels as DistributionChannel[],
    coordLat: data.coordLat,
    coordLng: data.coordLng,
    stores: data.stores?.map(buildOfferorStore)|| null,
    history: data.history?.map(buildOfferorHistory) || null,
    offerorUsers: data.userToOfferors
      ? data.userToOfferors.map((userToOfferor) => buildUser(userToOfferor.user))
      : [],
  })
}

export class OfferorRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string
    type?: OfferorType
    status?: OfferorStatus[]
    distributionChannels?: DistributionChannel[]
    communes?: Commune[]
    regions?: Region[]
  }) {
    const { search, type, status, distributionChannels, communes, regions } = filters ?? {}
    const normalizedSearch = search ? search.replace(/\./g, '') : undefined

    return and(
      isNull(offerorTable.deletedAt),
      normalizedSearch
        ? or(
            ilike(offerorTable.name, `%${normalizedSearch}%`),
            ilike(offerorTable.legalName, `%${normalizedSearch}%`),
            ilike(offerorTable.rut, `%${normalizedSearch}%`),
            ilike(offerorTable.legalRepresentativeName, `%${normalizedSearch}%`),
          )
        : undefined,
      type ? eq(offerorTable.type, type) : undefined,
      status && status.length > 0 ? inArray(offerorTable.status, status) : undefined,
      distributionChannels && distributionChannels.length > 0
        ? arrayOverlaps(offerorTable.distributionChannels, distributionChannels)
        : undefined,
      communes && communes.length > 0 ? inArray(offerorTable.commune, communes) : undefined,
      regions && regions.length > 0 ? inArray(offerorTable.region, regions) : undefined,
    )
  }

  private buildOrderByClause(filters?: { sortBy?: string; sortDirection?: 'asc' | 'desc' }) {
    const sortBy = filters?.sortBy
    const sortDirection = filters?.sortDirection ?? 'desc'

    if (!sortBy || !isOfferorSortColumn(sortBy)) {
      return [desc(offerorTable.createdAt)]
    }

    const column = OFFEROR_SORT_COLUMNS[sortBy]

    return [sortDirection === 'asc' ? asc(column) : desc(column)]
  }

  async create(data: OfferorInput): Promise<OfferorEntity> {
    const [createdOfferor] = await this._context.insert(offerorTable).values(data).returning()

    if (!createdOfferor) {
      throw new Error('Error creating offeror')
    }

    return buildOfferor(createdOfferor)
  }

  async getById(id: string): Promise<OfferorEntity | null> {
    const offeror = await this._context.query.offerorTable.findFirst({
      where: eq(offerorTable.id, id),
    })

    return offeror ? buildOfferor(offeror) : null
  }

  async getByRut(params: {
    rut: string
    includeRelations?: {
      stores?: boolean
      history?: boolean
    }
  }): Promise<OfferorEntity | null> {
    const normalizedRut = onlyHyphenRut(params.rut)
    if (!normalizedRut) return null

    const offeror = await this._context.query.offerorTable.findFirst({
      where: eq(offerorTable.rut, normalizedRut),
      with: {
        stores: params.includeRelations?.stores ? {
            where: (stores, { eq }) =>
              eq(stores.status, OfferorStoreStatus.ACTIVE),
            orderBy: (stores, { asc }) => [asc(stores.name)],
          } : undefined,
      },
    })

    return offeror ? buildOfferor(offeror) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      name?: string
      type?: OfferorType
      status?: OfferorStatus[]
      distributionChannels?: DistributionChannel[]
      communes?: Commune[]
      regions?: Region[]
      sortBy?: string
      sortDirection?: 'asc' | 'desc'
    }
  }): Promise<OfferorEntity[]> {
    const { limit, offset, filters } = params

    const offerors = await this._context.query.offerorTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: this.buildOrderByClause(filters),
    })

    return offerors.map((offeror) => buildOfferor(offeror))
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      type?: OfferorType
      status?: OfferorStatus[]
      distributionChannels?: DistributionChannel[]
      communes?: Commune[]
      regions?: Region[]
      sortBy?: string
      sortDirection?: 'asc' | 'desc'
    }
    includeRelations?: {
      stores?: boolean
      history?: boolean
    }
  }): Promise<{
    offerors: OfferorEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const offerors = await this._context.query.offerorTable.findMany({
      limit: pageSize,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: this.buildOrderByClause(filters),
      with: {
        stores: includeRelations?.stores ? true : undefined,
        history: includeRelations?.history ? true : undefined,
      },
    })

    const totalCount = await this.count({ filters })

    return {
      offerors: offerors.map(buildOfferor),
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      name?: string
      type?: OfferorType
      status?: OfferorStatus[]
      distributionChannels?: DistributionChannel[]
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(offerorTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async update(params: Partial<OfferorInput> & { id: string }): Promise<OfferorEntity> {
    const offeror = await this._context
      .update(offerorTable)
      .set({
        ...params,
      })
      .where(eq(offerorTable.id, params.id))
      .returning()

    if (!offeror.length) {
      throw new Error('Error updating offeror')
    }

    return buildOfferor(offeror[0])
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(offerorTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorTable.id, id))
      .returning()

    if (!result.length) {
      throw new Error('Error deleting offeror')
    }

    return result.length > 0
  }

  async inactivate(id: string, data: { deletedReason?: string | null }): Promise<boolean> {
    const result = await this._context
      .update(offerorTable)
      .set({
        status: OfferorStatus.INACTIVE,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorTable.id, id))
      .returning()

    if (!result.length) {
      throw new Error('Error inactivating offeror')
    }

    return result.length > 0
  }

  async listWithCarriers() {
    const offerors = await this._context.query.offerorTable.findMany({
      where: isNull(offerorTable.deletedAt),
      with: {
        carriers: true,
        stores: true,
      },
      orderBy: (offeror, { desc }) => [desc(offeror.createdAt)],
    })

    return offerors
  }
}
