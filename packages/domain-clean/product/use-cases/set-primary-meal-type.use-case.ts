import {
  ProductRepository,
  FoodCategoryMealTypeTupleToProductsRepository,
} from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'

export const setPrimaryMealTypeUseCase = async (input: {
  productId: string
  foodCategoryMealTypeTupleId: string
  isPrimary: boolean
}) => {
  const productRepository = new ProductRepository()
  const foodCategoryMealTypeTupleToProductsRepository =
    new FoodCategoryMealTypeTupleToProductsRepository()

  await unitOfWork.startTransaction(async (tx) => {
    productRepository.setContext(tx)
    foodCategoryMealTypeTupleToProductsRepository.setContext(tx)

    // Get product with meal type relations to find existing links
    const product = await productRepository.getById(input.productId, {
      foodCategoryMealTypeTupleToProducts: true,
    })

    if (!product) {
      throw new Error(`Product with id ${input.productId} not found`)
    }

    // Find existing relation for this meal type
    const existingRelation = product.foodCategoryMealTypeTupleToProducts?.find(
      (relation) => relation.foodCategoryMealTypeTupleId === input.foodCategoryMealTypeTupleId,
    )

    if (input.isPrimary) {
      // If setting as primary, first unset all other primary flags for this product
      const otherPrimaryRelations =
        product.foodCategoryMealTypeTupleToProducts?.filter(
          (relation) =>
            relation.isPrimary &&
            relation.foodCategoryMealTypeTupleId !== input.foodCategoryMealTypeTupleId,
        ) || []

      // Unset primary flags for other relations
      for (const relation of otherPrimaryRelations) {
        await foodCategoryMealTypeTupleToProductsRepository.updateById(relation.id, {
          isPrimary: false,
        })
      }

      // Set primary flag for target relation
      if (existingRelation) {
        await foodCategoryMealTypeTupleToProductsRepository.updateById(existingRelation.id, {
          isPrimary: true,
        })
      } else {
        // Create new relation with primary flag
        await foodCategoryMealTypeTupleToProductsRepository.create({
          productId: input.productId,
          foodCategoryMealTypeTupleId: input.foodCategoryMealTypeTupleId,
          isPrimary: true,
        })
      }
    } else {
      // If unsetting primary, just update the existing relation
      if (existingRelation) {
        await foodCategoryMealTypeTupleToProductsRepository.updateById(existingRelation.id, {
          isPrimary: false,
        })
      }
    }
  })

  return true
}
