import { dbClient, eq, sql, and, isNull, buildIncomingSku } from 'database'
import { PendingDonationBoxItemStatus } from 'domain-clean/enums'
import { PendingDonationBoxItem as PendingDonationBoxItemEntity } from 'domain-clean/pending-donation-box-item/pending-donation-box-item.entity'

import {
  pendingDonationBoxItemTable,
  PendingDonationBoxItemInput,
  PendingDonationBoxItemUpdate,
  PendingDonationBoxItem as PendingDonationBoxItemSchema,
  InternalSku,
  IncomingSku,
} from '../schema'

type PendingDonationBoxItemWithRelations = PendingDonationBoxItemSchema & {
  internalSku?: InternalSku | null
  incomingSku?: IncomingSku | null
}

export const buildPendingDonationBoxItem = (
  data: PendingDonationBoxItemWithRelations,
): PendingDonationBoxItemEntity => {
  return new PendingDonationBoxItemEntity({
    ...data,
    incomingSku: data.incomingSku ? buildIncomingSku(data.incomingSku) : null,
    status: data.status as PendingDonationBoxItemStatus,
  })
}

export class PendingDonationBoxItemRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { status?: PendingDonationBoxItemStatus }) {
    const { status } = filters ?? {}

    return and(
      isNull(pendingDonationBoxItemTable.deletedAt),
      status ? eq(pendingDonationBoxItemTable.status, status) : undefined,
    )
  }

  async getById(id: string): Promise<PendingDonationBoxItemEntity | null> {
    const pendingDonationBoxItem = await this._context.query.pendingDonationBoxItemTable.findFirst({
      where: (pendingDonationBoxItem, { eq, isNull }) =>
        and(eq(pendingDonationBoxItem.id, id), isNull(pendingDonationBoxItem.deletedAt)),
    })

    return pendingDonationBoxItem ? buildPendingDonationBoxItem(pendingDonationBoxItem) : null
  }

  async getByIncomingSkuId(
    incomingSkuId: string,
    status?: PendingDonationBoxItemStatus,
  ): Promise<PendingDonationBoxItemEntity[]> {
    const pendingDonationBoxItems = await this._context.query.pendingDonationBoxItemTable.findMany({
      where: (pendingDonationBoxItem, { eq, isNull, and }) =>
        and(
          eq(pendingDonationBoxItem.incomingSkuId, incomingSkuId),
          isNull(pendingDonationBoxItem.deletedAt),
          status ? eq(pendingDonationBoxItem.status, status) : undefined,
        ),
      orderBy: (pendingDonationBoxItem, { desc }) => desc(pendingDonationBoxItem.createdAt),
    })

    return pendingDonationBoxItems.map(buildPendingDonationBoxItem)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      status?: PendingDonationBoxItemStatus
    }
  }): Promise<PendingDonationBoxItemEntity[]> {
    const { limit, offset, filters } = params

    const pendingDonationBoxItems = await this._context.query.pendingDonationBoxItemTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (pendingDonationBoxItem, { desc }) => desc(pendingDonationBoxItem.createdAt),
    })

    return pendingDonationBoxItems.map(buildPendingDonationBoxItem)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      status?: PendingDonationBoxItemStatus
    }
  }): Promise<{
    pendingDonationBoxItems: PendingDonationBoxItemEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const offset = (page - 1) * pageSize

    const pendingDonationBoxItems = await this.list({
      limit: pageSize,
      offset,
      filters,
    })

    const totalCount = await this.count({ filters })

    return {
      pendingDonationBoxItems,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      search?: string
      status?: PendingDonationBoxItemStatus
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(pendingDonationBoxItemTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: PendingDonationBoxItemInput): Promise<PendingDonationBoxItemEntity> {
    const pendingDonationBoxItem = await this._context
      .insert(pendingDonationBoxItemTable)
      .values(data)
      .returning()

    if (!pendingDonationBoxItem) {
      throw new Error('Error creating pending donation box item')
    }

    return buildPendingDonationBoxItem(pendingDonationBoxItem[0])
  }

  async createMany(
    inputs: {
      offerorSkuCode: string
      donationBoxId: string
      quantity: number
      incomingSkuId: string
      unitPrice: number
    }[],
  ): Promise<PendingDonationBoxItemEntity[]> {
    if (inputs.length === 0) return []

    const rows = await this._context.insert(pendingDonationBoxItemTable).values(inputs).returning()

    return rows.map(buildPendingDonationBoxItem)
  }

  async update(params: PendingDonationBoxItemUpdate): Promise<PendingDonationBoxItemEntity> {
    const [pendingDonationBoxItem] = await this._context
      .update(pendingDonationBoxItemTable)
      .set(params)
      .where(eq(pendingDonationBoxItemTable.id, params.id))
      .returning()

    if (!pendingDonationBoxItem) {
      throw new Error('Pending donation box item not found')
    }

    return buildPendingDonationBoxItem(pendingDonationBoxItem)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(pendingDonationBoxItemTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(pendingDonationBoxItemTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async hasPendingByDonationBoxId(donationBoxId: string): Promise<boolean> {
    const result = await this._context
      .select({ id: pendingDonationBoxItemTable.id })
      .from(pendingDonationBoxItemTable)
      .where(
        and(
          eq(pendingDonationBoxItemTable.donationBoxId, donationBoxId),
          eq(pendingDonationBoxItemTable.status, PendingDonationBoxItemStatus.PENDING),
        ),
      )
      .limit(1)

    return result.length > 0
  }
}
