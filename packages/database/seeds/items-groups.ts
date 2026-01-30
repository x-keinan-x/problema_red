import { parseExcelDateNumber } from 'dates/formatters'
import { ItemsGroupStatus } from 'domain-clean/enums'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { itemsGroupTable } from '../schema'
import { mapFamilyType, mapItemsGroupStatus } from './mappers/enums-mappers'
import { chunkArray } from './utils/chunk-array'

const EXCEL_FILE_PATH = 'excels/grupo_de_items.xlsx'
const CHUNK_SIZE = 500

const seedItemsGroups = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const itemsGroupsToInsert: any[] = []

  for (const row of jsonData) {
    itemsGroupsToInsert.push({
      displayId: Number(row.pal_cod),
      name: row.pal_nom ? String(row.pal_nom).trim() : 'S.N.',
      status: row.pae_cod ? mapItemsGroupStatus(row.pae_cod) : ItemsGroupStatus.CREATED,
      type: mapFamilyType(row.tfp_cod ?? '1'),
      createdAt: parseExcelDateNumber(row.pal_fch_reg),
    })
  }

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(itemsGroupsToInsert, CHUNK_SIZE)) {
      await tx.insert(itemsGroupTable).values(chunk)
    }
  })
}

const seed = async () => {
  await seedItemsGroups()
}

export default seed
