import { FoodCategory } from 'domain-clean/enums'

export const FoodCategoryTranslation: Record<FoodCategory, string> = {
  [FoodCategory.LIQUID]: 'Líquido',
  [FoodCategory.DAIRY]: 'Lácteos',
  [FoodCategory.CARBOHYDRATE]: 'Carbohidrato',
  [FoodCategory.SIDE_DISH]: 'Acompañamiento',
  [FoodCategory.FRUIT]: 'Fruta',
  [FoodCategory.VEGETABLES]: 'Verduras',
  [FoodCategory.PROTEINS]: 'Proteínas',
  [FoodCategory.DESSERT]: 'Postre',
  [FoodCategory.DRESSING]: 'Aderezo',
  [FoodCategory.TEA_AND_COFFEE]: 'Té y café',
  [FoodCategory.SEASONING]: 'Aliño',
  [FoodCategory.SOUP_AND_BREAD]: 'Sopa y pan',
  [FoodCategory.PASTRY]: 'Repostería',
  [FoodCategory.CHOCOLATES_AND_SWEETS]: 'Chocolates y dulces',
  [FoodCategory.SALADS]: 'Ensaladas',
}
