import {
  dbClient,
  eq,
  and,
  isNull,
  inArray,
  buildFoodCategoryMealTypeTuple,
  buildProduct,
} from 'database'
import { FoodCategoryMealTypeTupleToProduct as FoodCategoryMealTypeTupleToProductEntity } from 'domain-clean/food-category-meal-type-tuple-to-product/food-category-meal-type-tuple-to-product.entity'

import {
  foodCategoryMealTypeTupleToProductsTable,
  FoodCategoryMealTypeTupleToProducts as FoodCategoryMealTypeTupleToProductsSchema,
  FoodCategoryMealTypeTuple,
  Product,
} from '../schema'

type FoodCategoryMealTypeTupleToProductsWithRelations =
  FoodCategoryMealTypeTupleToProductsSchema & {
    foodCategoryMealTypeTuple?: FoodCategoryMealTypeTuple | null
    product?: Product | null
  }

export const buildFoodCategoryMealTypeTupleToProduct = (
  data: FoodCategoryMealTypeTupleToProductsWithRelations,
): FoodCategoryMealTypeTupleToProductEntity => {
  return new FoodCategoryMealTypeTupleToProductEntity({
    ...data,
    foodCategoryMealTypeTuple: data.foodCategoryMealTypeTuple
      ? buildFoodCategoryMealTypeTuple(data.foodCategoryMealTypeTuple)
      : null,
    product: data.product ? buildProduct(data.product) : null,
  })
}

export class FoodCategoryMealTypeTupleToProductsRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(input: {
    productId: string
    foodCategoryMealTypeTupleId: string
    isPrimary?: boolean
  }): Promise<FoodCategoryMealTypeTupleToProductsSchema> {
    const [row] = await this._context
      .insert(foodCategoryMealTypeTupleToProductsTable)
      .values({
        productId: input.productId,
        foodCategoryMealTypeTupleId: input.foodCategoryMealTypeTupleId,
        isPrimary: Boolean(input.isPrimary),
      })
      .returning()

    return buildFoodCategoryMealTypeTupleToProduct(row)
  }

  async updateById(
    id: string,
    input: {
      isPrimary?: boolean
      foodCategoryMealTypeTupleId?: string
    },
  ): Promise<FoodCategoryMealTypeTupleToProductsSchema> {
    const [row] = await this._context
      .update(foodCategoryMealTypeTupleToProductsTable)
      .set({
        ...(input.isPrimary !== undefined ? { isPrimary: input.isPrimary } : {}),
        ...(input.foodCategoryMealTypeTupleId
          ? { foodCategoryMealTypeTupleId: input.foodCategoryMealTypeTupleId }
          : {}),
      })
      .where(eq(foodCategoryMealTypeTupleToProductsTable.id, id))
      .returning()

    return buildFoodCategoryMealTypeTupleToProduct(row)
  }

  async deleteById(id: string): Promise<void> {
    await this._context
      .delete(foodCategoryMealTypeTupleToProductsTable)
      .where(eq(foodCategoryMealTypeTupleToProductsTable.id, id))
  }

  async deleteByProductId(productId: string): Promise<void> {
    await this._context
      .delete(foodCategoryMealTypeTupleToProductsTable)
      .where(eq(foodCategoryMealTypeTupleToProductsTable.productId, productId))
  }

  async deleteByComposite(input: {
    productId: string
    foodCategoryMealTypeTupleId: string
  }): Promise<void> {
    await this._context
      .delete(foodCategoryMealTypeTupleToProductsTable)
      .where(
        and(
          eq(foodCategoryMealTypeTupleToProductsTable.productId, input.productId),
          eq(
            foodCategoryMealTypeTupleToProductsTable.foodCategoryMealTypeTupleId,
            input.foodCategoryMealTypeTupleId,
          ),
        ),
      )
  }

  async getIdsByProductIds(productIds: string[]): Promise<string[]> {
    const links = await this._context
      .select({ id: foodCategoryMealTypeTupleToProductsTable.id })
      .from(foodCategoryMealTypeTupleToProductsTable)
      .where(
        and(
          inArray(foodCategoryMealTypeTupleToProductsTable.productId, productIds),
          isNull(foodCategoryMealTypeTupleToProductsTable.deletedAt),
        ),
      )

    return links.map((link) => link.id)
  }

  async listByProductId(productId: string): Promise<FoodCategoryMealTypeTupleToProductsSchema[]> {
    const rows = await this._context
      .select()
      .from(foodCategoryMealTypeTupleToProductsTable)
      .where(
        and(
          eq(foodCategoryMealTypeTupleToProductsTable.productId, productId),
          isNull(foodCategoryMealTypeTupleToProductsTable.deletedAt),
        ),
      )

    return rows.map(buildFoodCategoryMealTypeTupleToProduct)
  }

  async createMany(
    inputs: {
      productId: string
      foodCategoryMealTypeTupleId: string
      isPrimary?: boolean
    }[],
  ): Promise<FoodCategoryMealTypeTupleToProductsSchema[]> {
    if (inputs.length === 0) return []

    const rows = await this._context
      .insert(foodCategoryMealTypeTupleToProductsTable)
      .values(
        inputs.map((input) => ({
          productId: input.productId,
          foodCategoryMealTypeTupleId: input.foodCategoryMealTypeTupleId,
          isPrimary: Boolean(input.isPrimary),
        })),
      )
      .returning()

    return rows.map(buildFoodCategoryMealTypeTupleToProduct)
  }

  async deleteMany(foodCategoryMealTypeTupleIds: string[], productId: string): Promise<number> {
    if (foodCategoryMealTypeTupleIds.length === 0) return 0

    const result = await this._context
      .delete(foodCategoryMealTypeTupleToProductsTable)
      .where(
        and(
          eq(foodCategoryMealTypeTupleToProductsTable.productId, productId),
          inArray(
            foodCategoryMealTypeTupleToProductsTable.foodCategoryMealTypeTupleId,
            foodCategoryMealTypeTupleIds,
          ),
        ),
      )

    return result.rowCount || 0
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<number> {
    const result = await this._context
      .update(foodCategoryMealTypeTupleToProductsTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(
        and(
          inArray(foodCategoryMealTypeTupleToProductsTable.id, ids),
          isNull(foodCategoryMealTypeTupleToProductsTable.deletedAt),
        ),
      )

    return result.rowCount || 0
  }
}
