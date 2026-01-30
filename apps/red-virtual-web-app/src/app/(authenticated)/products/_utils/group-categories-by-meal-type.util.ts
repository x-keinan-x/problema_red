import { FoodCategory, MealType } from 'domain-clean/enums'
import { FoodCategoryTranslation } from 'translations'

export interface FoodCategoryMealType {
  id: string
  mealType: MealType
  foodCategory: FoodCategory
}

export const groupCategoriesByMealType = (catalog: FoodCategoryMealType[] | undefined) => {
  const grouped: Record<MealType, { id: string; name: string }[]> = {
    [MealType.BREAKFAST]: [],
    [MealType.SNACK]: [],
    [MealType.LUNCH]: [],
    [MealType.TEATIME]: [],
    [MealType.DINNER]: [],
    [MealType.PET_FOOD]: [],
  }

  if (!catalog) return grouped

  for (const item of catalog) {
    grouped[item.mealType].push({
      id: item.id,
      name: FoodCategoryTranslation[item.foodCategory],
    })
  }

  for (const key of Object.keys(grouped)) {
    grouped[key as MealType].sort((a, b) => a.name.localeCompare(b.name, 'es', { numeric: true }))
  }

  return grouped
}
