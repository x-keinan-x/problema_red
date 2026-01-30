import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { sealTable, SealInput } from '../schema/seal'

const EXCEL_FILE_PATH = 'excels/sellos.xlsx'

const seed = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)

  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  const seals: SealInput[] = jsonData.map((row) => ({
    displayId: Number(row.etp_cod),
    gloss: String(row.etp_gls).trim(),
    isActive: true,
  }))

  await dbClient.insert(sealTable).values(seals).onConflictDoNothing()
}

export default seed
