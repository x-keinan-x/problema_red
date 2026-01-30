import { pgEnum } from 'drizzle-orm/pg-core'

export const MealTypeEnum = pgEnum('type_of_meal', [
  'BREAKFAST',
  'LUNCH',
  'SNACK',
  'DINNER',
  'TEATIME',
  'PET_FOOD'
])
