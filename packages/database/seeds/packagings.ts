import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { internalSkuDetailTable, packagingTable } from '../schema'
import { mapUnitOfMeasure } from './mappers/enums-mappers'
import { EXCEL_PATHS, SeedDataSource } from './seed-config'
import { chunkArray } from './utils/chunk-array'

const CHUNK_SIZE = 500

const seedPackagings = async (source: SeedDataSource) => {
  const excelPath = EXCEL_PATHS.packaging[source]

  const filePath = path.join(__dirname, excelPath)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const packagingsToInsert: any[] = []

  const internalSkuDetails = await dbClient
    .select({
      id: internalSkuDetailTable.id,
      displayId: internalSkuDetailTable.displayId,
    })
    .from(internalSkuDetailTable)

  const internalSkuDetailsMap = new Map<number, string>(
    internalSkuDetails.map((i) => [Number(i.displayId), i.id]),
  )

  for (const row of jsonData) {
    const internalSkuDetailDisplayId = Number(row.sku_cod)
    const internalSkuDetailId = internalSkuDetailsMap.get(internalSkuDetailDisplayId)
    if (!internalSkuDetailId) continue

    packagingsToInsert.push({
      displayId: Number(row.fes_corr),
      internalSkuDetailId,
      unitMeasure: mapUnitOfMeasure(String(row.umd_cod)),
      description: String(row.fes_gls_embalaje_det) ?? '',
      quantity: Number(row.fes_cant_unid),
      divisible: Number(row.fes_divisible_por),
    })
  }

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(packagingsToInsert, CHUNK_SIZE)) {
      await tx.insert(packagingTable).values(chunk)
    }
  })
}

const seed = async (source: SeedDataSource) => {
  await seedPackagings(source)
}

export default seed
