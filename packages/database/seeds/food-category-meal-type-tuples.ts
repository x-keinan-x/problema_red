import { FoodCategory, MealType } from 'domain-clean/enums'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { foodCategoryMealTypeTuple } from '../schema/food-category-meal-type-tuple'

const EXCEL_FILE_PATH = 'excels/categorias.xlsx'

export const FoodCategoryTextToEnum: Record<string, FoodCategory> = {
  LÍQUIDO: FoodCategory.LIQUID,
  LACTEOS: FoodCategory.DAIRY,
  CARBOHIDRATO: FoodCategory.CARBOHYDRATE,
  ACOMPAÑAMIENTO: FoodCategory.SIDE_DISH,
  FRUTA: FoodCategory.FRUIT,
  VERDURAS: FoodCategory.VEGETABLES,
  PROTEÍNAS: FoodCategory.PROTEINS,
  POSTRE: FoodCategory.DESSERT,
  ADEREZO: FoodCategory.DRESSING,
  'TÉ Y CAFÉ': FoodCategory.TEA_AND_COFFEE,
  ALIÑO: FoodCategory.SEASONING,
  'SOPA Y PAN': FoodCategory.SOUP_AND_BREAD,
  REPOSTERÍA: FoodCategory.PASTRY,
  'CHOCOLATES Y DULCES': FoodCategory.CHOCOLATES_AND_SWEETS,
  ENSALADAS: FoodCategory.SALADS,
}

export const MealTypeTextToEnum: Record<string, MealType> = {
  DESAYUNO: MealType.BREAKFAST,
  COLACIÓN: MealType.SNACK,
  ALMUERZO: MealType.LUNCH,
  CENA: MealType.DINNER,
  ONCE: MealType.TEATIME,
}

const seedFoodCategoryMealTypeTuples = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  const categoryMealTypeTupleToInsert = jsonData
    .map((row) => {
      return {
        displayId: Number(row.ctc_cod),
        foodCategory: FoodCategoryTextToEnum[row.ctc_gls],
        mealType: MealTypeTextToEnum[row.ctp_gls.trim()],
        assignmentOrder: Number(row.ctc_orden_asigna),
      }
    })
    .filter((f): f is NonNullable<typeof f> => f !== null)

  await dbClient.insert(foodCategoryMealTypeTuple).values(categoryMealTypeTupleToInsert)
}

const seed = async () => {
  await seedFoodCategoryMealTypeTuples()
}

export default seed
