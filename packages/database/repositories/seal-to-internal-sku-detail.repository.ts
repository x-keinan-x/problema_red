import { dbClient, eq, and, inArray, isNull, buildInternalSkuDetail } from 'database'
import { SealToInternalSkuDetail as SealToInternalSkuDetailEntity } from 'domain-clean/seal/seal-to-internal-sku.entity'

import {
  SealToInternalSkuDetail as SealToInternalSkuDetailSchema,
  InternalSkuDetail as InternalSkuDetailSchema,
  Seal as SealSchema,
  sealToInternalSkuDetailTable,
} from '../schema'
import { buildSeal } from './seal.repository'

type SealToInternalSkuDetailWithRelations = SealToInternalSkuDetailSchema & {
  seal?: SealSchema
  internalSkuDetail?: InternalSkuDetailSchema
}

export const buildSealToInternalSkuDetail = (
  data: SealToInternalSkuDetailWithRelations,
): SealToInternalSkuDetailEntity => {
  return new SealToInternalSkuDetailEntity({
    ...data,
    seal: data.seal ? buildSeal(data.seal) : undefined,
    internalSkuDetail: data.internalSkuDetail
      ? buildInternalSkuDetail(data.internalSkuDetail)
      : undefined,
  })
}

export class SealToInternalSkuRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(input: {
    internalSkuId: string
    sealId: string
  }): Promise<SealToInternalSkuDetailEntity> {
    const [row] = await this._context
      .insert(sealToInternalSkuDetailTable)
      .values({
        internalSkuDetailId: input.internalSkuId,
        sealId: input.sealId,
      })
      .returning()

    return buildSealToInternalSkuDetail(row)
  }

  async createMany(
    inputs: { internalSkuDetailId: string; sealId: string }[],
  ): Promise<SealToInternalSkuDetailEntity[]> {
    if (inputs.length === 0) return []

    const rows = await this._context.insert(sealToInternalSkuDetailTable).values(inputs).returning()

    return rows.map(buildSealToInternalSkuDetail)
  }

  async updateMany(
    inputs: { internalSkuDetailId: string; sealId: string }[],
  ): Promise<SealToInternalSkuDetailEntity[]> {
    if (inputs.length === 0) return []

    const rows = await this._context
      .insert(sealToInternalSkuDetailTable)
      .values(inputs)
      .onConflictDoNothing()
      .returning()

    return rows.map(buildSealToInternalSkuDetail)
  }
  async deleteByComposite(input: {
    internalSkuDetailId: string
    sealId: string
  }): Promise<boolean> {
    const result = await this._context
      .delete(sealToInternalSkuDetailTable)
      .where(
        and(
          eq(sealToInternalSkuDetailTable.internalSkuDetailId, input.internalSkuDetailId),
          eq(sealToInternalSkuDetailTable.sealId, input.sealId),
        ),
      )

    return result.rowCount ? result.rowCount > 0 : false
  }

  async getInternalSkuDetailsBySealId(sealId: string): Promise<SealToInternalSkuDetailSchema[]> {
    return await this._context
      .select()
      .from(sealToInternalSkuDetailTable)
      .where(eq(sealToInternalSkuDetailTable.sealId, sealId))
  }

  async getSealsByInternalSkuDetailId(
    internalSkuDetailId: string,
  ): Promise<SealToInternalSkuDetailSchema[]> {
    return await this._context
      .select()
      .from(sealToInternalSkuDetailTable)
      .where(eq(sealToInternalSkuDetailTable.internalSkuDetailId, internalSkuDetailId))
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy?: string | null; deletedReason?: string | null },
  ): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(sealToInternalSkuDetailTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason,
      })
      .where(
        and(
          inArray(sealToInternalSkuDetailTable.id, ids),
          isNull(sealToInternalSkuDetailTable.deletedAt),
        ),
      )

    return result.rowCount || 0
  }
}
