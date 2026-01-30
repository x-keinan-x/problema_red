import {
  dbClient,
  eq,
  isNull,
  and,
  sql,
  buildEntryDispatchGuide,
  buildPackaging,
  buildItemsGroup,
  buildInternalSku,
  ilike,
  buildRequiresSelectionItem,
} from 'database'
import { EntryDispatchGuideItem as EntryDispatchGuideItemEntity } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'
import { EntryDispatchGuideItemStatus } from 'domain-clean/enums'

import {
  EntryDispatchGuideItemInput,
  entryDispatchGuideItemTable,
  EntryDispatchGuideItemUpdate,
  EntryDispatchGuideItem as EntryDispatchGuideItemSchema,
  EntryDispatchGuide,
  Packaging,
  ItemsGroup,
  InternalSku,
  RequiresSelectionItem,
} from '../schema'

type EntryDispatchGuideItemWithRelations = EntryDispatchGuideItemSchema & {
  entryDispatchGuide?: EntryDispatchGuide
  packaging?: Packaging
  internalSku?: InternalSku
  itemsGroup?: ItemsGroup
  requiresSelectionItem?: RequiresSelectionItem
}

export const buildEntryDispatchGuideItem = (
  data: EntryDispatchGuideItemWithRelations,
): EntryDispatchGuideItemEntity => {
  return new EntryDispatchGuideItemEntity({
    ...data,
    entryDispatchGuide: data.entryDispatchGuide
      ? buildEntryDispatchGuide(data.entryDispatchGuide)
      : null,
    packaging: data.packaging ? buildPackaging(data.packaging) : null,
    internalSku: data.internalSku ? buildInternalSku(data.internalSku) : null,
    itemsGroup: data.itemsGroup ? buildItemsGroup(data.itemsGroup) : null,
    requiresSelectionItem: data.requiresSelectionItem
      ? buildRequiresSelectionItem(data.requiresSelectionItem)
      : null,
  })
}

export class EntryDispatchGuideItemRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    id?: string
    itemsGroupId?: string
    status?: EntryDispatchGuideItemStatus[]
    search?: string
    addedLater?: boolean
    entryDispatchGuideId?: string
  }) {
    const { id, itemsGroupId, entryDispatchGuideId, search, addedLater } = filters ?? {}

    return and(
      isNull(entryDispatchGuideItemTable.deletedAt),
      id ? eq(entryDispatchGuideItemTable.entryDispatchGuideId, id) : undefined,
      itemsGroupId ? eq(entryDispatchGuideItemTable.itemsGroupId, itemsGroupId) : undefined,
      search ? ilike(entryDispatchGuideItemTable.displayId, `%${search}%`) : undefined,
      entryDispatchGuideId
        ? eq(entryDispatchGuideItemTable.entryDispatchGuideId, entryDispatchGuideId)
        : undefined,
      typeof addedLater === 'boolean'
        ? eq(entryDispatchGuideItemTable.addedLater, addedLater)
        : undefined,
    )
  }

  async create(data: EntryDispatchGuideItemInput): Promise<EntryDispatchGuideItemEntity> {
    const [entryDispatchGuide] = await this._context
      .insert(entryDispatchGuideItemTable)
      .values(data)
      .returning()

    if (!entryDispatchGuide) {
      throw new Error('Error creating entry dispatch guide item')
    }

    return buildEntryDispatchGuideItem(entryDispatchGuide)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      id?: string
      itemsGroupId?: string
      status?: EntryDispatchGuideItemStatus[]
      search?: string
      addedLater?: boolean
      entryDispatchGuideId?: string
    }
    includeRelations?: {
      entryDispatchGuide?: boolean
      packaging?: boolean
      internalSku?: boolean
      internalSkuDetail?: boolean
    }
  }): Promise<EntryDispatchGuideItemEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const entryDispatchGuides = await this._context.query.entryDispatchGuideItemTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      with: {
        entryDispatchGuide: includeRelations?.entryDispatchGuide ? true : undefined,
        packaging: includeRelations?.packaging ? true : undefined,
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

    return entryDispatchGuides.map(buildEntryDispatchGuideItem)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      id?: string
      itemsGroupId?: string
      status?: EntryDispatchGuideItemStatus[]
      search?: string
      addedLater?: boolean
    }
    includeRelations?: {
      entryDispatchGuide?: boolean
      packaging?: boolean
      internalSku?: boolean
      internalSkuDetail?: boolean
    }
  }): Promise<{
    entryDispatchGuideItems: EntryDispatchGuideItemEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const entryDispatchGuideItems = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count({ filters })

    return {
      entryDispatchGuideItems,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      id?: string
      itemsGroupId?: string
      status?: EntryDispatchGuideItemStatus[]
      search?: string
      addedLater?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(entryDispatchGuideItemTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async getById(params: {
    id: string
    includeRelations?: {
      packaging?: boolean
      internalSku?: boolean
    }
  }): Promise<EntryDispatchGuideItemEntity | null> {
    const entryDispatchGuideItem = await this._context.query.entryDispatchGuideItemTable.findFirst({
      where: (guide, { and, eq, isNull }) => and(eq(guide.id, params.id), isNull(guide.deletedAt)),
      with: {
        packaging: params.includeRelations?.packaging ? true : undefined,
        internalSku: params.includeRelations?.internalSku
          ? { with: { internalSkuDetail: true } }
          : undefined,
      },
    })

    return entryDispatchGuideItem ? buildEntryDispatchGuideItem(entryDispatchGuideItem) : null
  }

  async findManyByRequiresSelectionItemId(
    id: string,
    includeRelations?: { packaging?: boolean },
  ): Promise<EntryDispatchGuideItemEntity[]> {
    const entryDispatchGuideItems = await this._context.query.entryDispatchGuideItemTable.findMany({
      where: and(
        isNull(entryDispatchGuideItemTable.deletedAt),
        eq(entryDispatchGuideItemTable.requiresSelectionItemId, id),
      ),
      with: {
        packaging: includeRelations?.packaging ? true : undefined,
      },
      orderBy: (row, { desc }) => [desc(row.createdAt)],
    })

    return entryDispatchGuideItems.map(buildEntryDispatchGuideItem)
  }

  async update(data: EntryDispatchGuideItemUpdate): Promise<EntryDispatchGuideItemEntity> {
    const [updatedEntryDispatchGuide] = await this._context
      .update(entryDispatchGuideItemTable)
      .set(data)
      .where(eq(entryDispatchGuideItemTable.id, data.id))
      .returning()

    if (!updatedEntryDispatchGuide) {
      throw new Error('Entry dispatch guide item not found')
    }

    return buildEntryDispatchGuideItem(updatedEntryDispatchGuide)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string | null,
  ): Promise<EntryDispatchGuideItemEntity> {
    const [deletedEntryDispatchGuide] = await this._context
      .update(entryDispatchGuideItemTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(entryDispatchGuideItemTable.id, id))
      .returning()

    if (!deletedEntryDispatchGuide) {
      throw new Error('Entry dispatch guide item not found')
    }

    return buildEntryDispatchGuideItem(deletedEntryDispatchGuide)
  }

  async findByEntryDispatchGuideId(
    entryDispatchGuideId: string,
  ): Promise<EntryDispatchGuideItemEntity[]> {
    const entryDispatchGuideItems = await this._context.query.entryDispatchGuideItemTable.findMany({
      where: (item, { eq, isNull, and }) =>
        and(eq(item.entryDispatchGuideId, entryDispatchGuideId), isNull(item.deletedAt)),
      with: {
        internalSku: {
          with: {
            internalSkuDetail: true,
          },
        },
      },
    })

    return entryDispatchGuideItems.map(buildEntryDispatchGuideItem)
  }

  async existsByItemsGroupId(itemsGroupId: string): Promise<boolean> {
    const result = await this._context.query.entryDispatchGuideItemTable.findFirst({
      where: (item, { eq, isNull, and }) =>
        and(eq(item.itemsGroupId, itemsGroupId), isNull(item.deletedAt)),
      columns: {
        id: true,
      },
    })

    return !!result
  }
}
