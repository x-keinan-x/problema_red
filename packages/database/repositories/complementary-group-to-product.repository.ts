import { dbClient, eq, and, inArray, isNull } from 'database'
import { ComplementaryGroupToProduct as ComplementaryGroupToProductEntity } from 'domain-clean/product/complementary-group-to-product.entity'

import {
  complementaryGroupToProductTable,
  ComplementaryGroupToProduct as ComplementaryGroupToProductSchema,
  Product as ProductSchema,
  ComplementaryGroup,
} from '../schema'
import { buildProduct } from './product.repository'

type ComplementaryGroupToProductWithRelations = ComplementaryGroupToProductSchema & {
  complementaryGroup?: ComplementaryGroup
  product?: ProductSchema
}

export const buildComplementaryGroupToProduct = (
  data: ComplementaryGroupToProductWithRelations,
): ComplementaryGroupToProductEntity => {
  return new ComplementaryGroupToProductEntity({
    ...data,
    product: data.product ? buildProduct(data.product) : undefined,
  })
}

export class ComplementaryGroupToProductRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(input: {
    complementaryGroupId: string
    productId: string
  }): Promise<ComplementaryGroupToProductEntity> {
    const [row] = await this._context
      .insert(complementaryGroupToProductTable)
      .values({
        complementaryGroupId: input.complementaryGroupId,
        productId: input.productId,
      })
      .returning()

    return buildComplementaryGroupToProduct(row)
  }

  async createMany(
    inputs: { complementaryGroupId: string; productId: string }[],
  ): Promise<ComplementaryGroupToProductEntity[]> {
    if (inputs.length === 0) return []

    const rows = await this._context
      .insert(complementaryGroupToProductTable)
      .values(inputs)
      .returning()

    return rows.map(buildComplementaryGroupToProduct)
  }

  async deleteByComposite(input: {
    complementaryGroupId: string
    productId: string
  }): Promise<boolean> {
    const result = await this._context
      .delete(complementaryGroupToProductTable)
      .where(
        and(
          eq(complementaryGroupToProductTable.complementaryGroupId, input.complementaryGroupId),
          eq(complementaryGroupToProductTable.productId, input.productId),
        ),
      )

    return result.rowCount ? result.rowCount > 0 : false
  }

  async getProductsByGroupId(
    complementaryGroupId: string,
  ): Promise<ComplementaryGroupToProductSchema[]> {
    return await this._context
      .select()
      .from(complementaryGroupToProductTable)
      .where(eq(complementaryGroupToProductTable.complementaryGroupId, complementaryGroupId))
  }

  async getGroupsByProductId(productId: string): Promise<ComplementaryGroupToProductSchema[]> {
    return await this._context
      .select()
      .from(complementaryGroupToProductTable)
      .where(eq(complementaryGroupToProductTable.productId, productId))
  }

  async getProductIdsByGroupId(complementaryGroupId: string): Promise<string[]> {
    const relations = await this._context
      .select({ productId: complementaryGroupToProductTable.productId })
      .from(complementaryGroupToProductTable)
      .where(eq(complementaryGroupToProductTable.complementaryGroupId, complementaryGroupId))

    return relations.map((rel) => rel.productId)
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy?: string | null; deletedReason?: string | null },
  ): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(complementaryGroupToProductTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason,
      })
      .where(
        and(
          inArray(complementaryGroupToProductTable.id, ids),
          isNull(complementaryGroupToProductTable.deletedAt),
        ),
      )

    return result.rowCount || 0
  }
}
