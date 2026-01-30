import { parseExcelDateNumber } from 'dates/formatters'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { entryDispatchGuideTable, offerorStoreTable, offerorTable } from '../schema'
import { mapDistributionChannel, mapEntryDispatchGuideStatus } from './mappers/enums-mappers'
import { EXCEL_PATHS, SeedDataSource } from './seed-config'
import { chunkArray } from './utils/chunk-array'

const CHUNK_SIZE = 500

const seedEntryDispatchGuides = async (source: SeedDataSource) => {
  const excelPath = EXCEL_PATHS.entryDispatchGuide[source]

  const filePath = path.join(__dirname, excelPath)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const entryDispatchGuidesToInsert: any[] = []

  const offerors = await dbClient
    .select({
      id: offerorTable.id,
      displayId: offerorTable.displayId,
    })
    .from(offerorTable)

  const offerorsMap = new Map<number, string>(offerors.map((o) => [Number(o.displayId), o.id]))

  const offerorStores = await dbClient
    .select({
      id: offerorStoreTable.id,
      displayId: offerorStoreTable.displayId,
      offerorId: offerorStoreTable.offerorId,
    })
    .from(offerorStoreTable)

  const offerorStoresMap = new Map<string, Map<number, string>>()
  for (const store of offerorStores) {
    if (!offerorStoresMap.has(store.offerorId)) {
      offerorStoresMap.set(store.offerorId, new Map())
    }
    offerorStoresMap.get(store.offerorId)!.set(Number(store.displayId), store.id)
  }

  for (const row of jsonData) {
    if (Number(row.gdd_folio) < 0 || isNaN(Number(row.gdd_folio))) continue
    if (Number(row.gdd_corr) < 0) continue

    const offerorDisplayId = Number(row.ofe_cod)
    const offerorStoreDisplayId = Number(row.ofl_cod)
    const offerorId = offerorsMap.get(offerorDisplayId)
    if (!offerorId) continue

    const storeMap = offerorStoresMap.get(offerorId)
    const offerorStoreId = storeMap?.get(offerorStoreDisplayId)

    entryDispatchGuidesToInsert.push({
      displayId: Number(row.gdd_corr),
      offerorId,
      offerorStoreId: offerorStoreId ?? null,
      status: mapEntryDispatchGuideStatus(row.egd_cod),
      guideNumber: Number(row.gdd_folio),
      guideDate: parseExcelDateNumber(row.gdd_fch_doc),
      distributionChannel: mapDistributionChannel(row.alm_cod),
      requiresReissue: false,
      requiresOfferorCertificate: false,
      requiresSocialOrganizationCertificate: false,
    })
  }

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(entryDispatchGuidesToInsert, CHUNK_SIZE)) {
      await tx.insert(entryDispatchGuideTable).values(chunk)
    }
  })
}

const seed = async (source: SeedDataSource) => {
  await seedEntryDispatchGuides(source)
}

export default seed
