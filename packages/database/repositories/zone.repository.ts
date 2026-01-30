import { and, dbClient, eq, ilike, isNull, sql } from 'database'
import { Commune, Region } from 'domain-clean/enums'
import { Zone as ZoneEntity } from 'domain-clean/zone/zone.entity'

import { zoneTable, Zone as ZoneSchema, ZoneInput, ZoneUpdate } from '../schema'
import { calculatePagination } from '../utils/calculate-pagination'

type ZoneWithRelationsData = ZoneSchema

export const buildZone = (data: ZoneWithRelationsData): ZoneEntity => {
  return new ZoneEntity({
    ...data,
    communes: data.communes as Commune[],
    regions: data.regions as Region[],
  })
}

export class ZoneRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { search?: string }) {
    const { search } = filters ?? {}

    return and(
      isNull(zoneTable.deletedAt),
      search ? ilike(zoneTable.name, `%${search}%`) : undefined,
    )
  }

  async getById(id: string): Promise<ZoneEntity | null> {
    const zone = await this._context.query.zoneTable.findFirst({
      where: eq(zoneTable.id, id),
    })

    if (!zone) return null

    return buildZone(zone)
  }

  async create(data: ZoneInput): Promise<ZoneEntity> {
    const [zone] = await this._context.insert(zoneTable).values(data).returning()

    if (!zone) {
      throw new Error('Error in create zone')
    }

    return buildZone(zone)
  }

  async update(params: ZoneUpdate): Promise<ZoneEntity> {
    const zone = await this._context
      .update(zoneTable)
      .set(params)
      .where(eq(zoneTable.id, params.id))
      .returning()

    if (!zone) {
      throw new Error('Zone not found')
    }

    return buildZone(zone[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
    }
  }): Promise<ZoneEntity[]> {
    const { limit, offset, filters } = params

    const zones = await this._context.query.zoneTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (dc, { desc }) => [desc(dc.createdAt)],
    })

    return zones.map((dc) => buildZone(dc))
  }

  async count(params: {
    filters?: {
      search?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(zoneTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
    }
  }): Promise<{
    zones: ZoneEntity[]
    totalCount: number
  }> {
    const { filters, page, pageSize } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const zones = await this.list({ limit, offset, filters })
    const totalCount = await this.count({ filters })

    return { zones, totalCount }
  }
}
