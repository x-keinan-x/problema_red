import {
  ProductRepository,
  FoodCategoryMealTypeTupleToProductsRepository,
} from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'

export const syncProductMealTypesUseCase = async (input: {
  productId: string
  foodCategoryMealTypeTupleIds: string[]
  primaryMealTypeId?: string // Optional: which one should be primary
}) => {
  const productRepository = new ProductRepository()
  const foodCategoryMealTypeTupleToProductsRepository =
    new FoodCategoryMealTypeTupleToProductsRepository()

  await unitOfWork.startTransaction(async (tx) => {
    productRepository.setContext(tx)
    foodCategoryMealTypeTupleToProductsRepository.setContext(tx)

    // Get current product with meal type relations
    const product = await productRepository.getById(input.productId, {
      foodCategoryMealTypeTupleToProducts: true,
    })

    if (!product) {
      throw new Error(`Product with id ${input.productId} not found`)
    }

    const currentRelations = product.foodCategoryMealTypeTupleToProducts || []

    // Find relations to remove (not in new list)
    const relationsToRemove = currentRelations.filter(
      (relation) =>
        !input.foodCategoryMealTypeTupleIds.includes(relation.foodCategoryMealTypeTupleId),
    )

    // Find relations to add (not in current list)
    const currentMealTypeIds = currentRelations.map(
      (relation) => relation.foodCategoryMealTypeTupleId,
    )
    const relationsToAdd = input.foodCategoryMealTypeTupleIds.filter(
      (id) => !currentMealTypeIds.includes(id),
    )

    // Remove old relations
    for (const relation of relationsToRemove) {
      await foodCategoryMealTypeTupleToProductsRepository.deleteById(relation.id)
    }

    // Add new relations
    for (const mealTypeId of relationsToAdd) {
      const isPrimary = input.primaryMealTypeId === mealTypeId

      // If this is the primary one, unset other primary flags first
      if (isPrimary) {
        const otherPrimaryRelations = currentRelations.filter(
          (relation) => relation.isPrimary && relation.foodCategoryMealTypeTupleId !== mealTypeId,
        )

        for (const relation of otherPrimaryRelations) {
          await foodCategoryMealTypeTupleToProductsRepository.updateById(relation.id, {
            isPrimary: false,
          })
        }
      }

      await foodCategoryMealTypeTupleToProductsRepository.create({
        productId: input.productId,
        foodCategoryMealTypeTupleId: mealTypeId,
        isPrimary,
      })
    }

    // Handle primary flag changes for existing relations
    if (input.primaryMealTypeId) {
      // Unset primary for all current relations except the specified one
      const relationsToUnsetPrimary = currentRelations.filter(
        (relation) =>
          relation.isPrimary && relation.foodCategoryMealTypeTupleId !== input.primaryMealTypeId,
      )

      for (const relation of relationsToUnsetPrimary) {
        await foodCategoryMealTypeTupleToProductsRepository.updateById(relation.id, {
          isPrimary: false,
        })
      }

      // Set primary for the specified relation if it exists
      const primaryRelation = currentRelations.find(
        (relation) => relation.foodCategoryMealTypeTupleId === input.primaryMealTypeId,
      )

      if (primaryRelation && !primaryRelation.isPrimary) {
        await foodCategoryMealTypeTupleToProductsRepository.updateById(primaryRelation.id, {
          isPrimary: true,
        })
      }
    }
  })

  return true
}
