import { dbClient, eq, and, inArray, isNull } from 'database'
import { SubstituteGroupToProduct as SubstituteGroupToProductEntity } from 'domain-clean/product/substitute-group-to-product.entity'

import { substituteGroupToProductTable, SubstituteGroupToProduct as SubstituteGroupToProductSchema, Product as ProductSchema, SubstituteGroup } from '../schema'
import { buildProduct } from './product.repository'

type SubstituteGroupToProductWithRelations = SubstituteGroupToProductSchema & {
  substituteGroup?: SubstituteGroup | null
  product?: ProductSchema | undefined
}

export const buildSubstituteGroupToProduct = (data: SubstituteGroupToProductWithRelations): SubstituteGroupToProductEntity => {
  return new SubstituteGroupToProductEntity({
    ...data,
    product: data.product ? buildProduct(data.product) : undefined,
  })
}

export class SubstituteGroupToProductRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(input: { substituteGroupId: string, productId: string }): Promise<SubstituteGroupToProductEntity> {
    const [row] = await this._context
      .insert(substituteGroupToProductTable)
      .values({
        substituteGroupId: input.substituteGroupId,
        productId: input.productId,
      })
      .returning()

    return buildSubstituteGroupToProduct(row)
  }

  async createMany(inputs: { substituteGroupId: string, productId: string }[]): Promise<SubstituteGroupToProductEntity[]> {
    if (inputs.length === 0) return []

    const rows = await this._context
      .insert(substituteGroupToProductTable)
      .values(inputs)
      .returning()

    return rows.map(buildSubstituteGroupToProduct)
  }

  async deleteByComposite(input: { substituteGroupId: string, productId: string }): Promise<boolean> {
    const result = await this._context
      .delete(substituteGroupToProductTable)
      .where(
        and(
          eq(substituteGroupToProductTable.substituteGroupId, input.substituteGroupId),
          eq(substituteGroupToProductTable.productId, input.productId)
        )
      )

    return result.rowCount ? result.rowCount > 0 : false
  }


  async getProductIdsByGroupId(substituteGroupId: string): Promise<string[]> {
    const relations = await this._context
      .select({ productId: substituteGroupToProductTable.productId })
      .from(substituteGroupToProductTable)
      .where(eq(substituteGroupToProductTable.substituteGroupId, substituteGroupId))

    return relations.map(relation => relation.productId)
  }

  async getProductsByGroupId(substituteGroupId: string): Promise<SubstituteGroupToProductSchema[]> {
    return await this._context
      .select()
      .from(substituteGroupToProductTable)
      .where(eq(substituteGroupToProductTable.substituteGroupId, substituteGroupId))
  }

  async getGroupsByProductId(productId: string): Promise<SubstituteGroupToProductSchema[]> {
    return await this._context
      .select()
      .from(substituteGroupToProductTable)
      .where(eq(substituteGroupToProductTable.productId, productId))
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy?: string | null; deletedReason?: string | null },
  ): Promise<number> {
    if (ids.length === 0) return 0

    const result = await this._context
      .update(substituteGroupToProductTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason,
      })
      .where(and(inArray(substituteGroupToProductTable.id, ids), isNull(substituteGroupToProductTable.deletedAt)))

    return result.rowCount || 0
  }

}

