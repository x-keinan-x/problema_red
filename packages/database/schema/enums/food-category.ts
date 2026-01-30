import { pgEnum } from 'drizzle-orm/pg-core'

export const foodCategoryEnum = pgEnum('food_category', [
  'LIQUID',
  'DAIRY',
  'CARBOHYDRATE',
  'SIDE_DISH',
  'FRUIT',
  'VEGETABLES',
  'PROTEINS',
  'DESSERT',
  'DRESSING',
  'TEA_AND_COFFEE',
  'SEASONING',
  'SOUP_AND_BREAD',
  'PASTRY',
  'CHOCOLATES_AND_SWEETS',
  'SALADS',
])
