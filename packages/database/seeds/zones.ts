import { Region, Commune } from 'domain-clean/enums'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { zoneTable } from '../schema'
import { chunkArray } from './utils/chunk-array'
import { mapCommuneFromExcel, mapRegionFromExcel } from './utils/regions-and-communes-excel-utils'

const EXCEL_FILE_PATH = 'excels/zonas.xlsx'
const CHUNK_SIZE = 500

type ZoneInsert = typeof zoneTable.$inferInsert

const seedZones = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const zonesMap = new Map<string, ZoneAccumulator>()

  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName]

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

    for (const row of jsonData) {
      const name = row.Zona?.trim()
      if (!name) continue

      const region = mapRegionFromExcel(row.Region)
      const commune = mapCommuneFromExcel(row.Comuna)

      if (!zonesMap.has(name)) {
        zonesMap.set(name, {
          name,
          regions: new Set(),
          communes: new Set(),
        })
      }

      const zone = zonesMap.get(name)!
      zone.regions.add(region)
      zone.communes.add(commune)
    }
  }

  type ZoneAccumulator = {
    name: string
    regions: Set<Region>
    communes: Set<Commune>
  }

  const zonesToInsert = Array.from(zonesMap.values()).map((z) => ({
    name: z.name,
    regions: Array.from(z.regions) as ZoneInsert['regions'],
    communes: Array.from(z.communes) as ZoneInsert['communes'],
  }))

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(zonesToInsert, CHUNK_SIZE)) {
      await tx.insert(zoneTable).values(chunk)
    }
  })
}

const seed = async () => {
  await seedZones()
}

export default seed
