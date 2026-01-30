import { randomUUID } from 'crypto'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { donationBoxTable, offerorStoreTable } from '../schema'
import { EXCEL_PATHS, SeedDataSource } from './seed-config'
import { chunkArray } from './utils/chunk-array'
import { donationBoxStatusTranslation } from './utils/donation-box-status-translation'

const CHUNK_SIZE = 500

const seedDonationBoxes = async (source: SeedDataSource) => {
  const excelPath = EXCEL_PATHS.donationBox[source]

  const filePath = path.join(__dirname, excelPath)
  const workbook = XLSX.readFile(filePath)
  const sheet = workbook.Sheets[workbook.SheetNames[0]]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const donationBoxesToInsert: any[] = []

  const offerorStores = await dbClient
    .select({
      id: offerorStoreTable.id,
      displayId: offerorStoreTable.displayId,
    })
    .from(offerorStoreTable)

  const offerorStoreIdByDisplayId = new Map(
    offerorStores.map((store) => [store.displayId, store.id]),
  )

  for (const row of jsonData) {
    const internalDonationBoxId = randomUUID()

    const offerorStoreId = offerorStoreIdByDisplayId.get(row.ofl_cod)
    if (!offerorStoreId) continue

    donationBoxesToInsert.push({
      id: internalDonationBoxId,
      displayId: Number(row.don_id),
      offerorStoreId: offerorStoreId ? offerorStoreId : undefined,
      internalBoxNumber: Number(row.don_num_donacion),
      status: donationBoxStatusTranslation[row.des_gls],
    })
  }
  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(donationBoxesToInsert, CHUNK_SIZE)) {
      await tx.insert(donationBoxTable).values(chunk)
    }
  })
}

const seed = async (source: SeedDataSource) => {
  await seedDonationBoxes(source)
}

export default seed
