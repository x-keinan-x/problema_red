import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { recursiveModelDetailTable, recursiveModelTable } from '../schema'
import { chunkArray } from './utils/chunk-array'

const CHUNK_SIZE = 500
const EXCEL_FILE_PATH = 'excels/detalle_modelos_recursivos.xlsx'

const seedRecursiveModelDetails = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recursiveModelDetailsToInsert: any[] = []

  const recursiveModels = await dbClient
    .select({
      id: recursiveModelTable.id,
      displayId: recursiveModelTable.displayId,
    })
    .from(recursiveModelTable)

  const recursiveModelsMap = new Map<number, string>(
    recursiveModels.map((i) => [Number(i.displayId), i.id]),
  )

  for (const row of jsonData) {
    const recursiveModel = Number(row.rem_cod)
    const recursiveModelId = recursiveModelsMap.get(recursiveModel)
    if (!recursiveModelId) continue

    recursiveModelDetailsToInsert.push({
      displayId: Number(row.red_cod),
      recursiveModelId,
      distance: Number(row.red_distancia_km),
      notify: Number(row.red_flg_aviso_redalim) === 1,
    })
  }

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(recursiveModelDetailsToInsert, CHUNK_SIZE)) {
      await tx.insert(recursiveModelDetailTable).values(chunk)
    }
  })
}

const seed = async () => {
  await seedRecursiveModelDetails()
}

export default seed
