import { dbClient, eq, ilike, and, sql, isNull, inArray, buildOfferor, or, ne } from 'database'
import { Commune, OfferorStoreStatus, Region } from 'domain-clean/enums'
import { OfferorStore as OfferorStoreEntity } from 'domain-clean/offeror-store/offeror-store.entity'

import {
  offerorStoreTable,
  OfferorStore,
  OfferorStoreInput,
  OfferorStoreUpdate,
  Offeror,
  RecursiveModel,
} from '../schema'
import { buildRecursiveModel } from './recursive-model.repository'

type OfferorStoreWithRelationsData = OfferorStore & {
  offeror?: Offeror | null
  recursiveModel?: RecursiveModel | null
}

export const buildOfferorStore = (data: OfferorStoreWithRelationsData): OfferorStoreEntity => {
  return new OfferorStoreEntity({
    ...data,
    region: data.region as Region | null,
    commune: data.commune as Commune | null,
    status: data.status as OfferorStoreStatus,
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
    recursiveModel: data.recursiveModel ? buildRecursiveModel(data.recursiveModel) : null,
  })
}

export class OfferorStoreRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string
    offerorId?: string
    status?: OfferorStoreStatus[]
    communes?: Commune[]
    regions?: Region[]
    offerorsList?: string[]
  }) {
    const { search, offerorId, status, communes, regions, offerorsList } = filters ?? {}

    return and(
      isNull(offerorStoreTable.deletedAt),
      search
        ? or(
            ilike(offerorStoreTable.name, `%${search}%`),
            ilike(offerorStoreTable.internalCode, `%${search}%`),
          )
        : undefined,
      offerorId ? eq(offerorStoreTable.offerorId, offerorId) : undefined,
      status && status.length > 0 ? inArray(offerorStoreTable.status, status) : undefined,
      communes && communes.length > 0 ? inArray(offerorStoreTable.commune, communes) : undefined,
      regions && regions.length > 0 ? inArray(offerorStoreTable.region, regions) : undefined,
      offerorsList && offerorsList.length > 0
        ? inArray(offerorStoreTable.offerorId, offerorsList)
        : undefined,
    )
  }

  async create(data: OfferorStoreInput): Promise<OfferorStoreEntity> {
    const [offerorStore] = await this._context.insert(offerorStoreTable).values(data).returning()

    if (!offerorStore) {
      throw new Error('Error in create offeror store')
    }

    return buildOfferorStore(offerorStore)
  }

  async createIgnoreDuplicate(data: OfferorStoreInput): Promise<OfferorStoreEntity | null> {
    const result = await this._context
      .insert(offerorStoreTable)
      .values(data)
      .onConflictDoNothing({
        target: [offerorStoreTable.offerorId, offerorStoreTable.internalCode],
      })
      .returning()

    if (result.length === 0) return null

    return buildOfferorStore(result[0])
  }

  async getOrCreate(data: OfferorStoreInput): Promise<OfferorStoreEntity> {
    const [inserted] = await this._context
      .insert(offerorStoreTable)
      .values(data)
      .onConflictDoNothing({
        target: [offerorStoreTable.offerorId, offerorStoreTable.internalCode],
      })
      .returning()

    if (inserted) {
      return buildOfferorStore(inserted)
    }

    const existing = await this._context.query.offerorStoreTable.findFirst({
      where: (offerorStore, { eq, and, isNull }) =>
        and(
          eq(offerorStore.offerorId, data.offerorId),
          eq(offerorStore.internalCode, data.internalCode),
          isNull(offerorStore.deletedAt),
        ),
    })

    if (!existing) {
      throw new Error('OfferorStore not found after conflict (unexpected state)')
    }

    return buildOfferorStore(existing)
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string
      offerorId?: string
      status?: OfferorStoreStatus[]
      communes?: Commune[]
      regions?: Region[]
    }
    includeRelations?: {
      offeror?: boolean
    }
  }): Promise<OfferorStoreEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const offerorStores = await this._context.query.offerorStoreTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (offerorStore, { desc }) => desc(offerorStore.createdAt),
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
      },
    })

    return offerorStores.map((offerorStore) => buildOfferorStore(offerorStore))
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string
      offerorId?: string
      status?: OfferorStoreStatus[]
      communes?: Commune[]
      regions?: Region[]
      offerorsList?: string[]
    }
    includeRelations?: {
      offeror?: boolean
    }
  }): Promise<{
    offerorStores: OfferorStoreEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const offerorStores = await this._context.query.offerorStoreTable.findMany({
      limit: pageSize,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (product, { desc }) => [desc(product.createdAt)],
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
      },
    })

    const [{ count: totalCount }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(offerorStoreTable)
      .where(this.buildWhereClause(filters))

    return {
      offerorStores: offerorStores.map((offerorStore) => {
        return buildOfferorStore(offerorStore)
      }),
      totalCount: Number(totalCount),
    }
  }

  async getById(id: string): Promise<OfferorStoreEntity | null> {
    const offerorStore = await this._context.query.offerorStoreTable.findFirst({
      where: eq(offerorStoreTable.id, id),
    })

    return offerorStore ? buildOfferorStore(offerorStore) : null
  }

  async getIdsByOfferorId(offerorId: string): Promise<string[]> {
    const offerorStores = await this._context
      .select({ id: offerorStoreTable.id })
      .from(offerorStoreTable)
      .where(eq(offerorStoreTable.offerorId, offerorId))

    return offerorStores.map((offerorStore) => offerorStore.id)
  }

  async update(params: OfferorStoreUpdate): Promise<OfferorStoreEntity> {
    const [updated] = await this._context
      .update(offerorStoreTable)
      .set({
        ...params,
      })
      .where(eq(offerorStoreTable.id, params.id))
      .returning()

    if (!updated) {
      throw new Error('Offeror store not found')
    }

    return buildOfferorStore(updated)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(offerorStoreTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorStoreTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(offerorStoreTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(inArray(offerorStoreTable.id, ids))

    return result.rowCount || 0
  }

  async inactivate(id: string, data: { deletedReason?: string | null }): Promise<boolean> {
    const result = await this._context
      .update(offerorStoreTable)
      .set({
        status: OfferorStoreStatus.INACTIVE,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(offerorStoreTable.id, id))
      .returning()

    if (!result.length) {
      throw new Error('Error inactivating offeror store')
    }

    return result.length > 0
  }

  async inactivateMany(ids: string[], data: { deletedReason?: string | null }): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(offerorStoreTable)
      .set({
        status: OfferorStoreStatus.INACTIVE,
        deletedReason: data.deletedReason ?? null,
      })
      .where(inArray(offerorStoreTable.id, ids))

    return result.rowCount || 0
  }

  async findByOfferorIdAndInternalCode(params: {
    offerorId: string
    internalCode: number
    indeterminate?: boolean
  }): Promise<OfferorStoreEntity | null> {
    const { offerorId, internalCode, indeterminate } = params

    const offerorStore = await this._context.query.offerorStoreTable.findFirst({
      where: and(
        isNull(offerorStoreTable.deletedAt),
        eq(offerorStoreTable.offerorId, offerorId),
        eq(offerorStoreTable.internalCode, internalCode),
        indeterminate === undefined
          ? undefined
          : indeterminate
            ? eq(offerorStoreTable.status, OfferorStoreStatus.INDETERMINATE)
            : ne(offerorStoreTable.status, OfferorStoreStatus.INDETERMINATE),
      ),
    })

    return offerorStore ? buildOfferorStore(offerorStore) : null
  }
}
