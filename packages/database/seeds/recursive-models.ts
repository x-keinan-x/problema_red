import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { recursiveModelTable } from '../schema'
import { chunkArray } from './utils/chunk-array'
import { normalizeExcelArray } from './utils/normalize-excel-array'
import { mapNumericPriorityToEnum } from './utils/priority-mapper'

const CHUNK_SIZE = 500
const EXCEL_FILE_PATH = 'excels/modelos_recursivos.xlsx'

const seedRecursiveModels = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recursiveModelsToInsert: any[] = []

  for (const row of jsonData) {
    const prioritiesArray = normalizeExcelArray(row.red_array_prioridad)

    recursiveModelsToInsert.push({
      displayId: Number(row.rem_cod),
      name: String(row.rem_gls),
      isDefault: Number(row.rem_flg_default) === 1,
      isActive: Number(row.rem_flg_vig) === 1,
      priorities: prioritiesArray.map(mapNumericPriorityToEnum),
    })
  }

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(recursiveModelsToInsert, CHUNK_SIZE)) {
      await tx.insert(recursiveModelTable).values(chunk)
    }
  })
}

const seed = async () => {
  await seedRecursiveModels()
}

export default seed
