import { DistributionChannel } from 'domain-clean/enums'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { foodCategoryMealTypeTupleToProductsTable, foodCategoryMealTypeTuple } from '../schema'
import { familyTable } from '../schema/family'
import { productTable } from '../schema/product'
import { mapNumericPriorityToEnum } from './utils/priority-mapper'

const EXCEL_FILE_PATH = 'excels/productos.xlsx'

const normalizeUnit = (value: string | null): 'UNIT' | 'GRAM' => {
  if (!value) return 'GRAM'
  const v = value.trim().toLowerCase()

  return v.includes('u') || v.includes('unidad') ? 'UNIT' : 'GRAM'
}

const isUnitType = (value: string | null): boolean => {
  if (!value) return false
  const v = value.trim().toLowerCase()

  return v.includes('u') || v.includes('unidad')
}

const seedProducts = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const sheet = workbook.Sheets[workbook.SheetNames[0]]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: null }) as any[]

  const families = await dbClient
    .select({
      id: familyTable.id,
      displayId: familyTable.displayId,
    })
    .from(familyTable)

  const familyMap = new Map<number, string>(families.map((f) => [Number(f.displayId), f.id]))

  const categoryMealTypeTuples = await dbClient
    .select({
      id: foodCategoryMealTypeTuple.id,
      displayId: foodCategoryMealTypeTuple.displayId,
    })
    .from(foodCategoryMealTypeTuple)

  const categoryMealTypeTuplesMap = new Map<number, string>(
    categoryMealTypeTuples.map((c) => [Number(c.displayId), c.id]),
  )

  const productsToInsert = jsonData
    .map((row) => {
      const familyDisplayId = Number(row.fap_cod)
      const familyId = familyMap.get(familyDisplayId)

      if (!familyId) {
        return null
      }

      const unitOfMeasure = normalizeUnit(String(row.prd_und_medida ?? 'gr'))
      const priority = Number(row.pdd_cod ?? 0)
      const rationsPerThousand = Number(row.prd_num_racion ?? 0)

      return {
        displayId: Number(row.prd_cod),
        familyId,
        name: String(row.prd_gls ?? 'Producto sin nombre'),
        applyBasket: row.prd_flg_apli_canasta === 1,
        unitOfMeasure,
        priority: mapNumericPriorityToEnum(priority),
        rationsPerThousand,
        isUnit: isUnitType(String(row.prd_und_medida)),
        channels: [DistributionChannel.SAN_BERNARDO_WAREHOUSE],
      }
    })
    .filter((row): row is NonNullable<typeof row> => row !== null)

  // await dbClient.insert(productTable).values(productsToInsert)
  const insertedProducts = await dbClient
    .insert(productTable)
    .values(productsToInsert)
    .returning({ id: productTable.id, displayId: productTable.displayId })

  const productMap = new Map<number, string>(insertedProducts.map((p) => [p.displayId, p.id]))

  const linksToInsert: { foodCategoryMealTypeTupleId: string; productId: string }[] = []

  for (const row of jsonData) {
    const productDisplayId = Number(row.prd_cod)
    const productId = productMap.get(productDisplayId)
    if (!productId) continue

    const categoryDisplayIds =
      String(row.prd_array_categ_comida ?? '')
        .match(/\d+/g)
        ?.map(Number) ?? []

    for (const categoryDisplayId of categoryDisplayIds) {
      const categoryId = categoryMealTypeTuplesMap.get(categoryDisplayId)
      if (categoryId) {
        linksToInsert.push({ foodCategoryMealTypeTupleId: categoryId, productId })
      }
    }
  }

  if (linksToInsert.length > 0) {
    await dbClient.insert(foodCategoryMealTypeTupleToProductsTable).values(linksToInsert)
  }
}

const seed = async () => {
  await seedProducts()
}

export default seed
