import {
  dbClient,
  eq,
  and,
  sql,
  isNull,
  gte,
  inArray,
} from 'database'
import { CarrierTrip as CarrierTripEntity } from 'domain-clean/carrier-trip/carrier-trip.entity'
import { CarrierTripCharge, CarrierTripType } from 'domain-clean/enums'

import {
  carrierTripTable,
  CarrierTrip,
  CarrierTripInput,
  Carrier as CarrierSchema,
  ScheduledStoreEntry as ScheduledStoreEntrySchema,
  OfferorStore as OfferorStoreSchema,
  Offeror as OfferorSchema,
  scheduledStoreEntryTable,
  offerorTable,
  carrierTable,
} from '../schema'
import { buildCarrier } from './carrier.repository'
import { buildScheduledStoreEntry } from './scheduled-store-entry.repository'

type CarrierTripWithRelations = CarrierTrip & {
  carrier?: (CarrierSchema & { offeror?: OfferorSchema | null }) | null
  scheduledStoreEntry?: (ScheduledStoreEntrySchema & { offerorStore?: OfferorStoreSchema | null }) | null
}

export const buildCarrierTrip = (data: CarrierTripWithRelations): CarrierTripEntity => {
  return new CarrierTripEntity({
    ...data,
    charge: data.charge as CarrierTripCharge,
    type: data.type as CarrierTripType,
    carrier: data.carrier ? buildCarrier(data.carrier) : null,
    scheduledStoreEntry: data.scheduledStoreEntry ? buildScheduledStoreEntry(data.scheduledStoreEntry) : null,
  })
}

export class CarrierTripRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string
    carrierId?: string
    scheduledStoreEntryId?: string
    dueDate?: string
    from?: string
    until?: string
    type?: string[]
    scheduledTime?: string[]
  }) {
    const { search, carrierId, scheduledStoreEntryId, dueDate, from, until, type, scheduledTime } = filters ?? {}
    const normalizedSearch = search ? search.replace(/\./g, '') : undefined

    return and(
      isNull(carrierTripTable.deletedAt),
      normalizedSearch ? sql`EXISTS (
        SELECT 1 FROM ${carrierTable} c
        JOIN ${offerorTable} o ON o.id = c.offeror_id
        WHERE c.id = ${carrierTripTable.carrierId} 
        AND o.name ILIKE ${`%${normalizedSearch}%`}
      )` : undefined,
      carrierId ? eq(carrierTripTable.carrierId, carrierId) : undefined,
      scheduledStoreEntryId
        ? eq(carrierTripTable.scheduledStoreEntryId, scheduledStoreEntryId)
        : undefined,
      dueDate ? gte(carrierTripTable.dueDate, dueDate) : undefined,
      from ? sql`EXISTS (
        SELECT 1 FROM ${scheduledStoreEntryTable} sse 
        WHERE sse.id = ${carrierTripTable.scheduledStoreEntryId} 
        AND sse.scheduled_date >= ${from}
      )` : undefined,
      until ? sql`EXISTS (
        SELECT 1 FROM ${scheduledStoreEntryTable} sse 
        WHERE sse.id = ${carrierTripTable.scheduledStoreEntryId} 
        AND sse.scheduled_date <= ${until}
      )` : undefined,
      type && type.length > 0 ? inArray(carrierTripTable.type, type as CarrierTripType[]) : undefined,
      scheduledTime && scheduledTime.length > 0 ? sql`EXISTS (
        SELECT 1 FROM ${scheduledStoreEntryTable} sse 
        WHERE sse.id = ${carrierTripTable.scheduledStoreEntryId} 
        AND sse.scheduled_time IN (${sql.join(scheduledTime, sql`, `)})
      )` : undefined,
    )
  }

  async create(data: CarrierTripInput): Promise<CarrierTripEntity> {
    const [createdCarrierTrip] = await this._context.insert(carrierTripTable).values(data).returning()

    if (!createdCarrierTrip) {
      throw new Error('Error creating carrier trip')
    }

    return buildCarrierTrip(createdCarrierTrip)
  }

  async getById(
    id: string,
    includeRelations?: {
      carrier?: boolean
      scheduledStoreEntry?: boolean
    },
  ): Promise<CarrierTripEntity | null> {
    const carrierTrip = await this._context.query.carrierTripTable.findFirst({
      where: eq(carrierTripTable.id, id),
      with: {
        carrier: includeRelations?.carrier ? true : undefined,
        scheduledStoreEntry: includeRelations?.scheduledStoreEntry ? true : undefined,
      },
    })

    if (!carrierTrip) return null

    return buildCarrierTrip(carrierTrip)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      carrierId?: string
      scheduledStoreEntryId?: string
      dueDate?: string
    }
    includeRelations?: {
      carrier?: boolean
      scheduledStoreEntry?: boolean
    }
  }): Promise<CarrierTripEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const carrierTrips = await this._context.query.carrierTripTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (carrierTrip, { desc }) => [desc(carrierTrip.createdAt)],
      with: {
        carrier: includeRelations?.carrier ? { with: { offeror: true } } : undefined,
        scheduledStoreEntry: includeRelations?.scheduledStoreEntry ? true : undefined,
      },
    })

    return carrierTrips.map(buildCarrierTrip)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      carrierId?: string
      scheduledStoreEntryId?: string
      dueDate?: string
      from?: string
      until?: string
      type?: string[]
      scheduledTime?: string[]
    }
    includeRelations?: {
      carrier?: boolean
      scheduledStoreEntry?: boolean
    }
  }): Promise<{
    carrierTrips: CarrierTripEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const carrierTrips = await this._context.query.carrierTripTable.findMany({
      limit: pageSize,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (carrierTrip, { desc }) => [desc(carrierTrip.createdAt)],
      with: {
        carrier: includeRelations?.carrier ? { with: { offeror: true } } : undefined,
        scheduledStoreEntry: includeRelations?.scheduledStoreEntry ? { with: { offerorStore: true } } : undefined,
      },
    })

    const totalCount = await this.count({ filters })

    return {
      carrierTrips: carrierTrips.map(buildCarrierTrip),
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      search?: string
      carrierId?: string
      scheduledStoreEntryId?: string
      dueDate?: string
      from?: string
      until?: string
      type?: string[]
      scheduledTime?: string[]
    }
  }): Promise<number> {
    const { filters } = params

    const [result] = await this._context
      .select({ count: sql<number>`count(*)::int` })
      .from(carrierTripTable)
      .where(this.buildWhereClause(filters))

    return result?.count ?? 0
  }
}
