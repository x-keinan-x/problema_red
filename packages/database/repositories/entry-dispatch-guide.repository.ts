import {
  dbClient,
  eq,
  isNull,
  and,
  ilike,
  sql,
  buildOfferor,
  buildOfferorCertificate,
  inArray,
  buildOfferorStore,
  buildEntryDispatchGuideItem,
  buildRequiresSelectionItem,
} from 'database'
import { EntryDispatchGuide as EntryDispatchGuideEntity } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { DistributionChannel, EntryDispatchGuideStatus } from 'domain-clean/enums'

import {
  EntryDispatchGuideItem,
  entryDispatchGuideItemTable,
  Offeror,
  OfferorCertificate,
  OfferorStore,
  RequiresSelectionItem,
  requiresSelectionItemTable,
} from '../schema'
import {
  EntryDispatchGuideInput,
  entryDispatchGuideTable,
  EntryDispatchGuideUpdate,
  type EntryDispatchGuide,
} from '../schema/entry-dispatch-guide'

type EntryDispatchGuideWithRelations = EntryDispatchGuide & {
  offeror?: Offeror | null
  offerorStore?: OfferorStore | null
  offerorCertificate?: OfferorCertificate | null
  entryDispatchGuideItems?: EntryDispatchGuideItem[] | null
  requiresSelectionItems?: RequiresSelectionItem[] | null
}

export const buildEntryDispatchGuide = (
  data: EntryDispatchGuideWithRelations,
): EntryDispatchGuideEntity => {
  return new EntryDispatchGuideEntity({
    ...data,
    status: data.status as EntryDispatchGuideStatus,
    distributionChannel: data.distributionChannel as DistributionChannel,
    reissuedGuideNumber: data.reissuedGuideNumber == null ? null : Number(data.reissuedGuideNumber),
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
    offerorStore: data.offerorStore ? buildOfferorStore(data.offerorStore) : null,
    offerorCertificate: data.offerorCertificate
      ? buildOfferorCertificate(data.offerorCertificate)
      : null,
    entryDispatchGuideItems: data.entryDispatchGuideItems
      ? data.entryDispatchGuideItems.map(buildEntryDispatchGuideItem)
      : [],
    requiresSelectionItems: data.requiresSelectionItems
      ? data.requiresSelectionItems.map(buildRequiresSelectionItem)
      : [],
  })
}

export class EntryDispatchGuideRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    offerorStoreId?: string
    guideNumber?: string
    search?: string
    offerors?: string[]
    channels?: DistributionChannel[]
    offerorCertificateId?: string | null
    status?: EntryDispatchGuideStatus[]
    requiresOfferorCertificate?: boolean
    requiresReissue?: boolean
  }) {
    const {
      offerorStoreId,
      guideNumber,
      search,
      offerors,
      channels,
      offerorCertificateId,
      status,
      requiresOfferorCertificate,
      requiresReissue,
    } = filters ?? {}

    return and(
      isNull(entryDispatchGuideTable.deletedAt),
      offerorStoreId ? eq(entryDispatchGuideTable.offerorStoreId, offerorStoreId) : undefined,
      guideNumber ? ilike(entryDispatchGuideTable.guideNumber, `%${guideNumber}%`) : undefined,
      search ? ilike(sql`${entryDispatchGuideTable.guideNumber}::text`, `${search}`) : undefined,
      offerors && offerors.length > 0
        ? inArray(entryDispatchGuideTable.offerorId, offerors)
        : undefined,
      channels && channels.length > 0
        ? inArray(entryDispatchGuideTable.distributionChannel, channels)
        : undefined,
      offerorCertificateId !== undefined
        ? offerorCertificateId === null
          ? isNull(entryDispatchGuideTable.offerorCertificateId)
          : eq(entryDispatchGuideTable.offerorCertificateId, offerorCertificateId)
        : undefined,
      status?.length ? inArray(entryDispatchGuideTable.status, status) : undefined,
      requiresReissue !== undefined
        ? inArray(entryDispatchGuideTable.requiresReissue, [requiresReissue])
        : undefined,
      requiresOfferorCertificate !== undefined
        ? inArray(entryDispatchGuideTable.requiresOfferorCertificate, [requiresOfferorCertificate])
        : undefined,
    )
  }

  async create(data: EntryDispatchGuideInput): Promise<EntryDispatchGuideEntity> {
    const [entryDispatchGuide] = await this._context
      .insert(entryDispatchGuideTable)
      .values(data)
      .returning()

    if (!entryDispatchGuide) {
      throw new Error('Error creating entry dispatch guide')
    }

    return buildEntryDispatchGuide(entryDispatchGuide)
  }

  async getById(
    id: string,
    includeRelations?: {
      offerorCertificate?: boolean
      offeror?: boolean
      offerorStore?: boolean
    },
  ): Promise<EntryDispatchGuideEntity | null> {
    const entryDispatchGuide = await this._context.query.entryDispatchGuideTable.findFirst({
      where: (guide, { and, eq, isNull }) => and(eq(guide.id, id), isNull(guide.deletedAt)),
      with: {
        offerorCertificate: includeRelations?.offerorCertificate ? true : undefined,
        offeror: includeRelations?.offeror ? true : undefined,
        offerorStore: includeRelations?.offerorStore ? true : undefined,
        entryDispatchGuideItems: true,
        requiresSelectionItems: true,
      },
    })

    return entryDispatchGuide ? buildEntryDispatchGuide(entryDispatchGuide) : null
  }

  async getByNumberAndOfferorId(
    guideNumber: number,
    offerorId: string,
    includeRelations?: {
      offerorCertificate?: boolean
      offeror?: boolean
      offerorStore?: boolean
    },
  ): Promise<EntryDispatchGuideEntity | null> {
    const entryDispatchGuide = await this._context.query.entryDispatchGuideTable.findFirst({
      where: (guide, { and, eq, isNull }) =>
        and(
          eq(guide.guideNumber, guideNumber),
          eq(guide.offerorId, offerorId),
          isNull(guide.deletedAt),
        ),
      with: {
        offerorCertificate: includeRelations?.offerorCertificate ? true : undefined,
        offeror: includeRelations?.offeror ? true : undefined,
        offerorStore: includeRelations?.offerorStore ? true : undefined,
      },
    })

    return entryDispatchGuide ? buildEntryDispatchGuide(entryDispatchGuide) : null
  }

  async hasItemWithInternalSkuId(guideId: string, internalSkuId: string): Promise<boolean> {
    const result = await this._context.query.entryDispatchGuideItemTable.findFirst({
      where: (item, { and, eq, isNull }) =>
        and(
          eq(item.entryDispatchGuideId, guideId),
          eq(item.internalSkuId, internalSkuId),
          isNull(item.deletedAt),
        ),
    })

    return result ? true : false
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      offerorStoreId?: string
      guideNumber?: string
      search?: string
      status?: EntryDispatchGuideStatus[]
      requiresOfferorCertificate?: boolean
      requiresReissue?: boolean
    }
    includeRelations?: {
      offeror?: boolean
    }
  }): Promise<EntryDispatchGuideEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const entryDispatchGuides = await this._context.query.entryDispatchGuideTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (guide, { desc }) => [desc(guide.guideDate)],
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
      },
    })

    return entryDispatchGuides.map(buildEntryDispatchGuide)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      offerorStoreId?: string
      guideNumber?: string
      search?: string
      offerors?: string[]
      channels?: DistributionChannel[]
      offerorCertificateId?: string | null
      status?: EntryDispatchGuideStatus[]
      requiresOfferorCertificate?: boolean
      requiresReissue?: boolean
    }
    includeRelations?: {
      offeror?: boolean
    }
  }): Promise<{
    entryDispatchGuides: EntryDispatchGuideEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const entryDispatchGuides = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count({ filters })

    return {
      entryDispatchGuides,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      offerorStoreId?: string
      guideNumber?: string
      offerors?: string[]
      channels?: DistributionChannel[]
      offerorCertificateId?: string | null
      requiresOfferorCertificate?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(entryDispatchGuideTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async update(params: EntryDispatchGuideUpdate): Promise<EntryDispatchGuideEntity> {
    const [entryDispatchGuide] = await this._context
      .update(entryDispatchGuideTable)
      .set(params)
      .where(eq(entryDispatchGuideTable.id, params.id))
      .returning()

    if (!entryDispatchGuide) {
      throw new Error('Entry dispatch guide not found')
    }

    return buildEntryDispatchGuide(entryDispatchGuide)
  }

  async updateMany(
    ids: string[],
    data: Partial<EntryDispatchGuideInput>,
  ): Promise<EntryDispatchGuideEntity[]> {
    if (!ids || ids.length === 0) {
      return []
    }

    const updatedEntryDispatchGuides = await this._context
      .update(entryDispatchGuideTable)
      .set(data)
      .where(inArray(entryDispatchGuideTable.id, ids))
      .returning()

    if (!updatedEntryDispatchGuides || updatedEntryDispatchGuides.length === 0) {
      throw new Error('No entry dispatch guides found to update')
    }

    return updatedEntryDispatchGuides.map(buildEntryDispatchGuide)
  }

  async softDelete(
    id: string,
    deletedBy: string,
    deletedReason?: string,
  ): Promise<EntryDispatchGuideEntity> {
    const [deletedEntryDispatchGuide] = await this._context
      .update(entryDispatchGuideTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy,
        deletedReason,
      })
      .where(eq(entryDispatchGuideTable.id, id))
      .returning()

    if (!deletedEntryDispatchGuide) {
      throw new Error('Entry dispatch guide not found')
    }

    return buildEntryDispatchGuide(deletedEntryDispatchGuide)
  }

  async findByNumber(guideNumber: number): Promise<EntryDispatchGuideEntity | null> {
    const entryDispatchGuide = await this._context.query.entryDispatchGuideTable.findFirst({
      where: (guide, { eq }) => eq(guide.guideNumber, guideNumber),
    })

    return entryDispatchGuide ? buildEntryDispatchGuide(entryDispatchGuide) : null
  }

  async getTotalEntryDispatchGuideItemsWeightByGuideId(guideId: string): Promise<number> {
    const result = await this._context
      .select({
        totalWeight: sql<number>`COALESCE(SUM(${entryDispatchGuideItemTable.weight}), 0)`,
      })
      .from(entryDispatchGuideItemTable)
      .where(
        and(
          eq(entryDispatchGuideItemTable.entryDispatchGuideId, guideId),
          isNull(entryDispatchGuideItemTable.deletedAt),
          eq(entryDispatchGuideItemTable.considerWeight, true),
        ),
      )

    return Number(result[0]?.totalWeight ?? 0)
  }

  async getTotalRequiresSelectionItemsWeightByGuideId(guideId: string): Promise<number> {
    const result = await this._context
      .select({
        totalWeight: sql<number>`COALESCE(SUM(${requiresSelectionItemTable.quantity}), 0)`,
      })
      .from(requiresSelectionItemTable)
      .where(
        and(
          eq(requiresSelectionItemTable.entryDispatchGuideId, guideId),
          isNull(requiresSelectionItemTable.deletedAt),
        ),
      )

    return Number(result[0]?.totalWeight ?? 0)
  }

  async updateGuideWeight(guideId: string, weight: number): Promise<void> {
    await this._context
      .update(entryDispatchGuideTable)
      .set({ weight })
      .where(eq(entryDispatchGuideTable.id, guideId))
  }

  async getValidateEntryDispatchGuideStats(): Promise<{
    countNoRequiresReissue: number
    countRequiresReissue: number
    countPendingValidation: number
  }> {
    const [result] = await this._context
      .select({
        countNoRequiresReissue: sql<number>`
          SUM(CASE WHEN ${entryDispatchGuideTable.requiresReissue} = true THEN 1 ELSE 0 END)
        `,
        countRequiresReissue: sql<number>`
          SUM(CASE WHEN ${entryDispatchGuideTable.requiresReissue} = false THEN 1 ELSE 0 END)
        `,
        countPendingValidation: sql<number>`
          SUM(CASE WHEN ${entryDispatchGuideTable.status} = ${EntryDispatchGuideStatus.PENDING_VALIDATION} THEN 1 ELSE 0 END)
        `,
      })
      .from(entryDispatchGuideTable)
      .where(isNull(entryDispatchGuideTable.deletedAt))

    return {
      countNoRequiresReissue: Number(result.countNoRequiresReissue),
      countRequiresReissue: Number(result.countRequiresReissue),
      countPendingValidation: Number(result.countPendingValidation),
    }
  }
}
