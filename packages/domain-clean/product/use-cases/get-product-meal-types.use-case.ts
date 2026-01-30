import { ProductRepository } from 'database/repositories'
import { MealTypeEnum } from 'database/schema/enums/type-of-meal'

export const getProductMealTypesUseCase = async (productId: string) => {
  const productRepository = new ProductRepository()

  const mealTypes = await productRepository.getProductMealTypes(productId)
  const mealTypesList = mealTypes.map((item) => item.mealType)
  const primaryMealTypes = mealTypes.filter((item) => item.isPrimary).map((item) => item.mealType)
  const totalPossibleMealTypes = MealTypeEnum.enumValues.length

  return {
    productId,
    mealTypes: mealTypesList,
    primaryMealTypes,
    mealTypesCount: mealTypesList.length,
    primaryMealTypesCount: primaryMealTypes.length,
    totalPossibleMealTypes,
  }
}
