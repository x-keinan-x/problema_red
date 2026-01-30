import { Commune, OfferorStoreStatus, Region } from 'domain-clean/enums'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { offerorTable } from '../schema/offeror'
import { offerorStoreTable } from '../schema/offeror-store'

const EXCEL_FILE_PATH = 'excels/locales.xlsx'

const emptyStringToNull = (value: string | null): string | null => {
  return value === '' ? null : value
}

const seedOfferorStores = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  const offerors = await dbClient
    .select({
      id: offerorTable.id,
      displayId: offerorTable.displayId,
    })
    .from(offerorTable)

  const offerorMap = new Map<number, string>(offerors.map((o) => [Number(o.displayId), o.id]))

  const storesToInsert = jsonData
    .map((row) => {
      const offerorDisplayId = Number(row.ofe_cod)
      const offerorId = offerorMap.get(offerorDisplayId)

      if (!offerorId) {
        return null
      }

      return {
        displayId: Number(row.ofl_cod),
        offerorId,
        name: String(row.ofl_nom ?? 'Local sin nombre'),
        status: OfferorStoreStatus.ACTIVE,
        internalCode: Number(row.ofl_cod_local),
        addressStreet: emptyStringToNull(row.ofl_dir_calle),
        addressNumber: emptyStringToNull(row.ofl_dir_num),
        addressNotes: emptyStringToNull(row.ofl_dir_obs),
        commune: Commune.SANTIAGO,
        region: Region.METROPOLITANA_DE_SANTIAGO,
        coordLat: row.ofl_coord_x ?? null,
        coordLng: row.ofl_coord_y ?? null,
        retirementSchedule: emptyStringToNull(row.ofl_horario_ret),
        retirementNotes: emptyStringToNull(row.ofl_dir_obs),
      }
    })
    .filter((row): row is NonNullable<typeof row> => row !== null)

  await dbClient.insert(offerorStoreTable).values(storesToInsert)
}

const seed = async () => {
  await seedOfferorStores()
}

export default seed
