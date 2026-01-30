import { Product } from '../product.entity'

export const calculateProductCounts = (product: Product) => {
  const uniqueMealTypes = new Set()
  product.foodCategoryMealTypeTupleToProducts?.forEach((relation) => {
    if (relation.foodCategoryMealTypeTuple?.mealType) {
      uniqueMealTypes.add(relation.foodCategoryMealTypeTuple.mealType)
    }
  })

  return {
    skusCount: product.internalSkus?.length ?? 0,
    mealTypesCount: uniqueMealTypes.size,
  }
}

export type ProductStats = {
  skusCount: number
  mealTypesCount: number
}
