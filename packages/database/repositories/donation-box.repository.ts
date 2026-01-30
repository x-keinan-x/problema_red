import { dbClient, and, isNull, eq, inArray, ilike, sql, buildOfferorStore } from 'database'
import { DonationBox as DonationBoxEntity } from 'domain-clean/donation-box/donation-box.entity'
import { DonationBoxStatus, DonationCorrelativeType } from 'domain-clean/enums'

import {
  DonationBox,
  DonationBoxInput,
  DonationBoxItem,
  donationBoxTable,
  DonationBoxUpdate,
  OfferorStore,
} from '../schema'
import { calculatePagination } from '../utils'
import { buildDonationBoxItem } from './donation-box-item.repository'

type DonationBoxWithRelations = DonationBox & {
  donationBoxItems?: DonationBoxItem[]
  offerorStore?: OfferorStore | null
}

export const buildDonationBox = (data: DonationBoxWithRelations): DonationBoxEntity => {
  return new DonationBoxEntity({
    ...data,
    donationBoxItems: data.donationBoxItems ? data.donationBoxItems.map(buildDonationBoxItem) : [],
    offerorStore: data.offerorStore ? buildOfferorStore(data.offerorStore) : null,
    status: data.status as DonationBoxStatus,
    type: data.type as DonationCorrelativeType,
  })
}

export class DonationBoxRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { search?: string; offerorStoreId?: string }) {
    const { search, offerorStoreId } = filters ?? {}

    return and(
      search ? ilike(donationBoxTable.internalBoxNumber, `%${search}%`) : undefined,
      offerorStoreId ? eq(donationBoxTable.offerorStoreId, offerorStoreId) : undefined,
    )
  }

  async getIdsByOfferorStoreId(offerorStoreId: string): Promise<string[]> {
    const rows = await this._context
      .select({
        id: donationBoxTable.id,
      })
      .from(donationBoxTable)
      .where(and(eq(donationBoxTable.offerorStoreId, offerorStoreId)))

    return rows.map((row) => row.id)
  }

  async create(data: DonationBoxInput): Promise<DonationBoxEntity> {
    const donationBox = await this._context.insert(donationBoxTable).values(data).returning()

    if (!donationBox) {
      throw new Error('Error creating donation box')
    }

    return buildDonationBox(donationBox[0])
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      offerorStoreId?: string
    }
  }): Promise<DonationBoxEntity[]> {
    const { limit, offset, filters } = params

    const donationBoxes = await this._context.query.donationBoxTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (guide, { desc }) => [desc(guide.createdAt)],
    })

    return donationBoxes.map(buildDonationBox)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      offerorStoreId?: string
    }
  }): Promise<{
    donationBoxes: DonationBoxEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const donationBoxes = await this.list({
      limit,
      offset,
      filters,
    })

    const totalCount = await this.count({ filters })

    return {
      donationBoxes,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      search?: string
      offerorStoreId?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(donationBoxTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }
  async findIdsEligibleForCorrelation(): Promise<
    { id: string; offerorStoreId: string | null; type: DonationCorrelativeType | null }[]
  > {
    const rows = await this._context
      .select({
        id: donationBoxTable.id,
        offerorStoreId: donationBoxTable.offerorStoreId,
        type: donationBoxTable.type,
      })
      .from(donationBoxTable)
      .where(
        and(
          isNull(donationBoxTable.donationCorrelativeId),
          eq(donationBoxTable.hasUndeterminedOfferorStore, false),
          eq(donationBoxTable.hasUndeterminedItems, false),
        ),
      )

    return rows.map((row) => ({
      id: row.id,
      offerorStoreId: row.offerorStoreId,
      type: row.type as DonationCorrelativeType,
    }))
  }

  async update(data: DonationBoxUpdate): Promise<DonationBoxEntity> {
    const [updatedDonationBox] = await this._context
      .update(donationBoxTable)
      .set(data)
      .where(eq(donationBoxTable.id, data.id))
      .returning()

    if (!updatedDonationBox) {
      throw new Error('Donation box not found')
    }

    return buildDonationBox(updatedDonationBox)
  }

  async updateMany(ids: string[], data: Partial<DonationBoxInput>): Promise<DonationBoxEntity[]> {
    if (!ids || ids.length === 0) {
      return []
    }

    const donationBoxes = await this._context
      .update(donationBoxTable)
      .set(data)
      .where(inArray(donationBoxTable.id, ids))
      .returning()

    return donationBoxes.map(buildDonationBox)
  }
  async getById(params: {
    id: string
    includeRelations?: {
      offerorStore?: boolean
    }
  }): Promise<DonationBoxEntity | null> {
    const donationBox = await this._context.query.donationBoxTable.findFirst({
      with: {
        offerorStore: params.includeRelations?.offerorStore ? true : undefined,
      },
      where: (item, { eq }) => eq(item.id, params.id),
    })
    if (!donationBox) {
      return null
    }

    return buildDonationBox(donationBox)
  }
}
