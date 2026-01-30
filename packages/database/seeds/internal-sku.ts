import { randomUUID } from 'crypto'
import { UnitOfMeasure } from 'domain-clean/enums'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { internalSkuDetailTable, internalSkuTable, productTable } from '../schema'
import { EXCEL_PATHS, SeedDataSource } from './seed-config'
import { chunkArray } from './utils/chunk-array'

const CHUNK_SIZE = 500

const mapUnitOfMeasure = (type: string): UnitOfMeasure => {
  switch (type) {
    case 'gr':
      return UnitOfMeasure.GRAM
    case 'u':
      return UnitOfMeasure.UNIT
    case 'cc':
      return UnitOfMeasure.MILLILITRE
    default:
      return UnitOfMeasure.UNIT
  }
}

const seedInternalSku = async (source: SeedDataSource) => {
  const excelPath = EXCEL_PATHS.internalSku[source]

  const filePath = path.join(__dirname, excelPath)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  const products = await dbClient
    .select({
      id: productTable.id,
      displayId: productTable.displayId,
    })
    .from(productTable)

  const productMap = new Map<number, string>(products.map((p) => [Number(p.displayId), p.id]))

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const internalSkusToInsert: any[] = []

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const internalSkuDetailsToInsert: any[] = []

  for (const row of jsonData) {
    const productDisplayId = Number(row.prd_cod)
    const productId = productMap.get(productDisplayId)
    if (!productId) continue

    const internalSkuId = randomUUID()

    internalSkusToInsert.push({
      id: internalSkuId,
      code: Number(row.sku_cod),
      productId,
      isActive: true,
    })

    internalSkuDetailsToInsert.push({
      internalSkuId,
      displayId: Number(row.sku_cod),
      gloss: row.sku_gls,
      certificateGloss: row.sku_gls_certif,
      volumeWeight: Number(row.sku_peso_volumen),
      measurementUnit: mapUnitOfMeasure(String(row.sku_und_asigna) ?? ''),
    })
  }

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(internalSkusToInsert, CHUNK_SIZE)) {
      await tx.insert(internalSkuTable).values(chunk)
    }

    for (const chunk of chunkArray(internalSkuDetailsToInsert, CHUNK_SIZE)) {
      await tx.insert(internalSkuDetailTable).values(chunk)
    }
  })
}

const seed = async (source: SeedDataSource) => {
  await seedInternalSku(source)
}

export default seed
