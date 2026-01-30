import { MealType } from 'domain-clean/enums'

export const MealTypeTranslation: Record<MealType, string> = {
  [MealType.BREAKFAST]: 'Desayuno',
  [MealType.SNACK]: 'Colación',
  [MealType.LUNCH]: 'Almuerzo',
  [MealType.TEATIME]: 'Once',
  [MealType.DINNER]: 'Cena',
  [MealType.PET_FOOD]: 'Alimento Mascotas',
}
