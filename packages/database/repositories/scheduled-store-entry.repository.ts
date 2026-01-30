import { dbClient, desc, eq, ilike, and, sql, isNull } from 'database'
import { LoadType, StorageType } from 'domain-clean/enums'
import { ScheduledStoreEntry as ScheduledStoreEntryEntity } from 'domain-clean/scheduled-store-entry/scheduled-store-entry.entity'

import { scheduledStoreEntryTable, ScheduledStoreEntry, ScheduledStoreEntryInput, OfferorStore as OfferorStoreSchema } from '../schema'
import { buildOfferorStore } from './offeror-store.repository'

type ScheduledStoreEntryWithRelations = ScheduledStoreEntry & {
  offerorStore?: OfferorStoreSchema | null
}

export const buildScheduledStoreEntry = (
  data: ScheduledStoreEntryWithRelations
): ScheduledStoreEntryEntity => {
  return new ScheduledStoreEntryEntity({
    ...data,
    loadType: data.loadType as LoadType | null,
    storageType: data.storageType as StorageType,
    offerorStore: data.offerorStore ? buildOfferorStore(data.offerorStore) : null,
  })
}

export class ScheduledStoreEntryRepository {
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
      isNull(scheduledStoreEntryTable.deletedAt),
      search ? ilike(scheduledStoreEntryTable.notes, `%${search}%`) : undefined,
      offerorStoreId ? eq(scheduledStoreEntryTable.offerorStoreId, offerorStoreId) : undefined,
    )
  }

  async create(data: ScheduledStoreEntryInput): Promise<ScheduledStoreEntryEntity> {
    const [scheduledStoreEntry] = await this._context.insert(scheduledStoreEntryTable).values(data).returning()

    return buildScheduledStoreEntry(scheduledStoreEntry)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      offerorStoreId?: string
    }
  }): Promise<{
    scheduledStoreEntries: ScheduledStoreEntryEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters } = params
    const limit = pageSize
    const offset = (page - 1) * pageSize

    const scheduledStoreEntries = await this._context
      .select({
        id: scheduledStoreEntryTable.id,
        offerorStoreId: scheduledStoreEntryTable.offerorStoreId,
        loadType: scheduledStoreEntryTable.loadType,
        storageType: scheduledStoreEntryTable.storageType,
        notes: scheduledStoreEntryTable.notes,
        scheduledDate: scheduledStoreEntryTable.scheduledDate,
        scheduledTime: scheduledStoreEntryTable.scheduledTime,
        createdAt: scheduledStoreEntryTable.createdAt,
        updatedAt: scheduledStoreEntryTable.updatedAt,
        deletedAt: scheduledStoreEntryTable.deletedAt,
        deletedBy: scheduledStoreEntryTable.deletedBy,
        deletedReason: scheduledStoreEntryTable.deletedReason,
      })
      .from(scheduledStoreEntryTable)
      .where(this.buildWhereClause(filters))
      .groupBy(
        scheduledStoreEntryTable.id,
        scheduledStoreEntryTable.offerorStoreId,
        scheduledStoreEntryTable.loadType,
        scheduledStoreEntryTable.storageType,
        scheduledStoreEntryTable.notes,
        scheduledStoreEntryTable.scheduledDate,
        scheduledStoreEntryTable.scheduledTime,
        scheduledStoreEntryTable.createdAt,
        scheduledStoreEntryTable.updatedAt,
        scheduledStoreEntryTable.deletedAt,
        scheduledStoreEntryTable.deletedBy,
        scheduledStoreEntryTable.deletedReason,
      )
      .limit(limit)
      .offset(offset)
      .orderBy(desc(scheduledStoreEntryTable.createdAt))

    const [{ count: totalCount }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(scheduledStoreEntryTable)
      .where(this.buildWhereClause(filters))

    return {
      scheduledStoreEntries: scheduledStoreEntries.map((scheduledStoreEntry) => {
        return buildScheduledStoreEntry(scheduledStoreEntry)
      }),
      totalCount: Number(totalCount),
    }
  }

  async getById(id: string): Promise<ScheduledStoreEntryEntity | null> {
    const scheduledStoreEntry = await this._context.query.scheduledStoreEntryTable.findFirst({
      where: eq(scheduledStoreEntryTable.id, id),
    })

    return scheduledStoreEntry ? buildScheduledStoreEntry(scheduledStoreEntry) : null
  }

  async update(params: {
    id: string
    offerorStoreId?: string
    loadType?: LoadType | null
    storageType?: StorageType
    notes?: string | null
    scheduledDate?: string
    scheduledTime?: string
  }): Promise<ScheduledStoreEntryEntity> {
    const [updated] = await this._context
      .update(scheduledStoreEntryTable)
      .set({
        ...params,
      })
      .where(eq(scheduledStoreEntryTable.id, params.id))
      .returning()

    if (!updated) {
      throw new Error('Scheduled store entry not found')
    }

    return buildScheduledStoreEntry(updated)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(scheduledStoreEntryTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(scheduledStoreEntryTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }
}
