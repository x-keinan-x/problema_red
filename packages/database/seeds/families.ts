import { FamilyType } from 'domain-clean/enums'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { familyTable } from '../schema/family'
import { mapAssignmentModel, mapFamilyType, mapGender } from './mappers/enums-mappers'

const EXCEL_FILE_PATH = 'excels/familias.xlsx'

const seedFamilies = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  const familiesToInsert = jsonData
    .map((row) => {
      const name = String(row.fap_gls ?? '').trim()
      const MealType = mapFamilyType(String(row.tfp_cod) ?? '')

      if (!name) return null

      return {
        displayId: Number(row.fap_cod),
        name,
        assignmentModel: mapAssignmentModel(String(row.mas_cod) ?? ''),
        isFood: MealType === FamilyType.FOOD,
        payrollQuestion: !!row.fap_flg_pregunta_nomina && row.fap_flg_pregunta_nomina !== 0,
        requiresSize: !!row.fap_flg_requiere_talla && row.fap_flg_requiere_talla !== 0,
        minAge: row.fap_edad_min ?? null,
        maxAge: row.fap_edad_max ?? null,
        gender: mapGender(String(row.gen_cod) ?? ''),
        description: String(row.fap_descripcion ?? '').trim() || null,
        recoveryRate: 140,
      }
    })
    .filter((f): f is NonNullable<typeof f> => f !== null)

  await dbClient.insert(familyTable).values(familiesToInsert)
}

const seed = async () => {
  await seedFamilies()
}

export default seed
