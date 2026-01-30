import { dbClient, inArray, buildInternalSku, and, eq, isNull } from 'database'
import { DonationBoxItem as DonationBoxItemEntity } from 'domain-clean/donation-box-item/donation-box-item.entity'

import {
  DonationBoxItemInput,
  DonationBoxItem as DonationBoxItemSchema,
  donationBoxItemTable,
  DonationBoxItemUpdate,
  InternalSku,
} from '../schema'

type DonationBoxItemWithRelationsData = DonationBoxItemSchema & {
  internalSku?: InternalSku | null
}

export const buildDonationBoxItem = (
  data: DonationBoxItemWithRelationsData,
): DonationBoxItemEntity => {
  return new DonationBoxItemEntity({
    ...data,
    internalSku: data.internalSku ? buildInternalSku(data.internalSku) : null,
  })
}

export class DonationBoxItemRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { donationBoxId?: string }) {
    const { donationBoxId } = filters ?? {}

    return and(
      isNull(donationBoxItemTable.deletedAt),
      donationBoxId ? eq(donationBoxItemTable.donationBoxId, donationBoxId) : undefined,
    )
  }

  async create(data: DonationBoxItemInput): Promise<DonationBoxItemEntity> {
    const donationBoxItem = await this._context
      .insert(donationBoxItemTable)
      .values(data)
      .returning()

    if (!donationBoxItem) {
      throw new Error('Error creating donation box item')
    }

    return buildDonationBoxItem(donationBoxItem[0])
  }

  async createMany(
    inputs: {
      offerorSkuCode: string
      donationBoxId: string
      internalSkuId: string
      quantity: number
      unitPrice: number
    }[],
  ): Promise<DonationBoxItemEntity[]> {
    if (inputs.length === 0) return []

    const rows = await this._context.insert(donationBoxItemTable).values(inputs).returning()

    return rows.map(buildDonationBoxItem)
  }

  async update(data: DonationBoxItemUpdate): Promise<DonationBoxItemEntity> {
    const [updatedDonationBoxItem] = await this._context
      .update(donationBoxItemTable)
      .set(data)
      .where(eq(donationBoxItemTable.id, data.id))
      .returning()

    if (!updatedDonationBoxItem) {
      throw new Error('Donation box item not found')
    }

    return buildDonationBoxItem(updatedDonationBoxItem)
  }

  async updateMany(
    ids: string[],
    data: Partial<DonationBoxItemInput>,
  ): Promise<DonationBoxItemEntity[]> {
    if (!ids || ids.length === 0) {
      return []
    }

    const donationBoxItems = await this._context
      .update(donationBoxItemTable)
      .set(data)
      .where(inArray(donationBoxItemTable.id, ids))
      .returning()

    return donationBoxItems.map(buildDonationBoxItem)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      donationBoxId?: string
    }
    includeRelations?: {
      internalSku?: boolean
      internalSkuDetail?: boolean
    }
  }): Promise<DonationBoxItemEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const donationBoxItems = await this._context.query.donationBoxItemTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      with: {
        internalSku: includeRelations?.internalSku
          ? {
              with: {
                internalSkuDetail: includeRelations?.internalSkuDetail ? true : undefined,
              },
            }
          : undefined,
      },
      orderBy: (guide, { desc }) => [desc(guide.createdAt)],
    })

    return donationBoxItems.map(buildDonationBoxItem)
  }

  async getById(params: {
    id: string
    includeRelations?: {
      internalSku?: boolean
    }
  }): Promise<DonationBoxItemEntity | null> {
    const donationBoxItem = await this._context.query.donationBoxItemTable.findFirst({
      where: (item, { eq }) => eq(item.id, params.id),
      with: {
        internalSku: params.includeRelations?.internalSku
          ? { with: { internalSkuDetail: true } }
          : undefined,
      },
    })

    return donationBoxItem ? buildDonationBoxItem(donationBoxItem) : null
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<DonationBoxItemEntity> {
    const [deletedDonationBoxItem] = await this._context
      .update(donationBoxItemTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(donationBoxItemTable.id, id))
      .returning()

    if (!deletedDonationBoxItem) {
      throw new Error('Entry dispatch guide item not found')
    }

    return buildDonationBoxItem(deletedDonationBoxItem)
  }

  async findByDonationBoxIds(donationBoxIds: string[]): Promise<DonationBoxItemEntity[]> {
    if (!donationBoxIds || donationBoxIds.length === 0) {
      return []
    }

    const donationBoxItems = await this._context.query.donationBoxItemTable.findMany({
      where: (item, { inArray }) => inArray(item.donationBoxId, donationBoxIds),
      with: {
        internalSku: {
          with: {
            internalSkuDetail: true,
          },
        },
      },
    })

    return donationBoxItems.map(buildDonationBoxItem)
  }
}
