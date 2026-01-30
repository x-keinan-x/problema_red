import { and, dbClient, eq, gte, inArray, lte, sql } from 'database'
import { dateStringToEndOfDayIso } from 'dates'
import { DonationCorrelative as DonationCorrelativeEntity } from 'domain-clean/donation-correlative/donation-correlative.entity'
import { DonationCorrelativeStatus, DonationCorrelativeType } from 'domain-clean/enums'

import {
  donationCorrelativeTable,
  DonationCorrelative as DonationCorrelativeSchema,
  OfferorStore,
  RDTOffer,
  Center,
  DonationBox,
  rdtOfferTable,
  centerTable,
  offerorStoreTable,
  DonationCorrelativeInput,
} from '../schema'
import { calculatePagination } from '../utils/calculate-pagination'
import { buildDonationBox } from './donation-box.repository'
import { buildOfferorStore } from './offeror-store.repository'
import { buildRDTOffer } from './rdt-offer.repository'

type DonationCorrelativeWithRelationsData = DonationCorrelativeSchema & {
  offerorStore?: OfferorStore | null
  rdtOffer?: (RDTOffer & { center?: Center | null }) | null
  donationBoxes?: DonationBox[]
}

export const buildDonationCorrelative = (
  data: DonationCorrelativeWithRelationsData,
): DonationCorrelativeEntity => {
  const donationBoxes = data.donationBoxes ? data.donationBoxes.map(buildDonationBox) : []

  return new DonationCorrelativeEntity({
    ...data,
    status: data.status as DonationCorrelativeStatus,
    type: data.type as DonationCorrelativeType,
    offerorStore: data.offerorStore ? buildOfferorStore(data.offerorStore) : null,
    rdtOffer: data.rdtOffer ? buildRDTOffer(data.rdtOffer) : null,
    donationBoxes,
  })
}

export class DonationCorrelativeRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    types?: DonationCorrelativeType[]
    centerIds?: string[]
    socialOrganizationId?: string
    status?: DonationCorrelativeStatus
    offerorIds?: string[]
    from?: string
    until?: string
  }) {
    const { types, centerIds, socialOrganizationId, status, offerorIds, from, until } =
      filters ?? {}

    return and(
      types ? inArray(donationCorrelativeTable.type, types) : undefined,
      centerIds
        ? sql`${donationCorrelativeTable.id} IN (
          SELECT ro.donation_correlative_id
          FROM ${rdtOfferTable} ro
          WHERE ro.center_id IN (${sql.join(centerIds, sql`, `)})
        )`
        : undefined,
      offerorIds
        ? sql`${donationCorrelativeTable.offerorStoreId} IN (
          SELECT os.id
          FROM ${offerorStoreTable} os
          WHERE os.offeror_id IN (${sql.join(offerorIds, sql`, `)})
        )`
        : undefined,
      socialOrganizationId
        ? sql`${donationCorrelativeTable.id} IN (
          SELECT ro.donation_correlative_id
          FROM ${rdtOfferTable} ro
          WHERE ro.center_id IN (
            SELECT c.id
            FROM ${centerTable} c
            WHERE c.social_organization_id = ${socialOrganizationId}
          )
        )`
        : undefined,
      status ? eq(donationCorrelativeTable.status, status) : undefined,
      from ? gte(donationCorrelativeTable.retrievalDate, from) : undefined,
      until
        ? lte(donationCorrelativeTable.retrievalDate, dateStringToEndOfDayIso(until))
        : undefined,
    )
  }

  async create(data: DonationCorrelativeInput): Promise<DonationCorrelativeEntity> {
    const donationCorrelative = await this._context
      .insert(donationCorrelativeTable)
      .values(data)
      .returning()

    if (!donationCorrelative) {
      throw new Error('Error creating donation correlative')
    }

    return buildDonationCorrelative(donationCorrelative[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      types?: DonationCorrelativeType[]
      centerIds?: string[]
      socialOrganizationId?: string
      status?: DonationCorrelativeStatus
      offerorIds?: string[]
      from?: string
      until?: string
    }
    includeRelations?: {
      offerorStore?: boolean
      rdtOffer?: boolean
      donationBoxes?: boolean
    }
  }): Promise<DonationCorrelativeEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const donationCorrelatives = await this._context.query.donationCorrelativeTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (dc, { desc }) => [desc(dc.createdAt)],
      with: {
        offerorStore: includeRelations?.offerorStore
          ? {
              with: {
                offeror: true,
              },
            }
          : undefined,
        rdtOffer: includeRelations?.rdtOffer
          ? {
              with: {
                center: true,
              },
            }
          : undefined,
        donationBoxes: includeRelations?.donationBoxes ? true : undefined,
      },
    })

    return donationCorrelatives.map((dc) => buildDonationCorrelative(dc))
  }

  async count(params: {
    filters?: {
      types?: DonationCorrelativeType[]
      centerIds?: string[]
      socialOrganizationId?: string
      offerorIds?: string[]
      status?: DonationCorrelativeStatus
      from?: string
      until?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(donationCorrelativeTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      types?: DonationCorrelativeType[]
      centerIds?: string[]
      socialOrganizationId?: string
      status?: DonationCorrelativeStatus
      offerorIds?: string[]
      from?: string
      until?: string
    }
    includeRelations?: {
      offerorStore?: boolean
      rdtOffer?: boolean
      donationBoxes?: boolean
    }
  }): Promise<{
    donationCorrelatives: DonationCorrelativeEntity[]
    totalCount: number
  }> {
    const { filters, includeRelations, page, pageSize } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const donationCorrelatives = await this.list({ limit, offset, filters, includeRelations })
    const totalCount = await this.count({ filters })

    return { donationCorrelatives, totalCount }
  }
}
