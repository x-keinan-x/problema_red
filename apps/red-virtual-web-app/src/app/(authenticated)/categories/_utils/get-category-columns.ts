import { FoodCategoryMealTypeTuple as FoodCategoryMealTypeTupleEntity } from 'domain-clean/food-category-meal-type-tuple/food-category-meal-type-tuple.entity'

import { CategoriesColumns } from '../_components/categories-list.columns'

export const getCategoryColumns = (
  foodCategoryMealTypeTuples: FoodCategoryMealTypeTupleEntity[],
): CategoriesColumns[] => {
  return foodCategoryMealTypeTuples.map((tuple) => {
    return {
      id: tuple.id,
      assignmentOrder: tuple.assignmentOrder,
      mealType: tuple.mealType,
      foodCategory: tuple.foodCategory,
      displayId: tuple.displayId,
    }
  })
}
