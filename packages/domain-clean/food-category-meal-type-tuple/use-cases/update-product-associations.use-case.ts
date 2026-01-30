import { FoodCategoryMealTypeTupleToProductsRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'

export interface UpdateProductFoodCategoryMealTypeAssociationsParams {
  productId: string
  foodCategoryMealTypeTupleIds: string[]
}

export const updateProductFoodCategoryMealTypeAssociationsUseCase = async (
  params: UpdateProductFoodCategoryMealTypeAssociationsParams,
) => {
  const { productId, foodCategoryMealTypeTupleIds } = params

  return await unitOfWork.startTransaction(async (tx) => {
    const repo = new FoodCategoryMealTypeTupleToProductsRepository()
    repo.setContext(tx)

    const existing = await repo.listByProductId(productId)
    const existingIds = new Set(existing.map((e) => e.foodCategoryMealTypeTupleId))
    const newIds = new Set(foodCategoryMealTypeTupleIds)

    const toCreate = foodCategoryMealTypeTupleIds.filter((id) => !existingIds.has(id))
    const toDelete = existing
      .filter((e) => !newIds.has(e.foodCategoryMealTypeTupleId))
      .map((e) => e.foodCategoryMealTypeTupleId)

    const [created, deleted] = await Promise.all([
      toCreate.length > 0
        ? repo.createMany(toCreate.map((id) => ({ productId, foodCategoryMealTypeTupleId: id })))
        : Promise.resolve([]),
      toDelete.length > 0 ? repo.deleteMany(toDelete, productId) : Promise.resolve(0),
    ])

    return {
      created: created.length,
      deleted,
    }
  })
}
