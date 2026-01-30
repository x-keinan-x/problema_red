import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { donationBoxItemTable, donationBoxTable, internalSkuTable } from '../schema'
import { chunkArray } from './utils/chunk-array'

const CHUNK_SIZE = 500
const EXCEL_FILE_PATH = 'excels/items_cajas_donaciones.xlsx'

const seedDonationBoxItems = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const sheet = workbook.Sheets[workbook.SheetNames[0]]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const donationBoxItemsToInsert: any[] = []

  const donationBoxes = await dbClient
    .select({
      id: donationBoxTable.id,
      displayId: donationBoxTable.displayId,
    })
    .from(donationBoxTable)

  const donationBoxIdByDisplayId = new Map(donationBoxes.map((box) => [box.displayId, box.id]))

  const internalSkus = await dbClient
    .select({
      id: internalSkuTable.id,
      code: internalSkuTable.code,
    })
    .from(internalSkuTable)

  const internalSkuIdByCode = new Map(internalSkus.map((sku) => [sku.code, sku.id]))

  const parseExcelDate = (value: string): Date => {
    const [datePart] = value.split(' ')
    const [year, month, day] = datePart.split('-').map(Number)

    return new Date(year, month - 1, day)
  }

  for (const row of jsonData) {
    const donationBoxId = donationBoxIdByDisplayId.get(Number(row.id_don))
    const internalSkuId = internalSkuIdByCode.get(row.sku_cod)
    if (!donationBoxId) continue
    if (!internalSkuId) continue

    donationBoxItemsToInsert.push({
      donationBoxId,
      internalSkuId,
      offerorSkuCode: row.sku_ofe,
      quantity: Number(row.cant),
      expirationDate: parseExcelDate(row.fch_vnc_est),
      unitPrice: Number(row.val),
    })
  }
  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(donationBoxItemsToInsert, CHUNK_SIZE)) {
      await tx.insert(donationBoxItemTable).values(chunk)
    }
  })
}

const seed = async () => {
  await seedDonationBoxItems()
}

export default seed
