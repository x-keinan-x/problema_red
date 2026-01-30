import { dbClient, eq, and, isNull, inArray } from 'database'

import { productDescriptionTable, ProductDescription } from '../schema'

export const buildProductDescription = (data: ProductDescription): ProductDescription => {
  return data
}

export class ProductDescriptionRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async createMany(descriptions: { productId: string; descriptionId: string }[]) {
    return await this._context.insert(productDescriptionTable).values(descriptions)
  }

  async deleteByProductId(productId: string) {
    return await this._context
      .delete(productDescriptionTable)
      .where(eq(productDescriptionTable.productId, productId))
  }

  async getIdsByProductIds(productIds: string[]): Promise<string[]> {
    const descriptions = await this._context
      .select({ id: productDescriptionTable.id })
      .from(productDescriptionTable)
      .where(
        and(inArray(productDescriptionTable.productId, productIds), isNull(productDescriptionTable.deletedAt))
      )

    return descriptions.map((desc) => desc.id)
  }

  async softDeleteMany(ids: string[], data: { deletedBy: string, deletedReason?: string | null }): Promise<number> {
    const result = await this._context
      .update(productDescriptionTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(
        and(
          inArray(productDescriptionTable.id, ids),
          isNull(productDescriptionTable.deletedAt)
        )
      )

    return result.rowCount || 0
  }
}
