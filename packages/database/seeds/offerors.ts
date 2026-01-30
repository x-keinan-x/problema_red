import { DistributionChannel, Commune, Region } from 'domain-clean/enums'
import path from 'path'
import { onlyHyphenRut } from 'string/formatters/rut'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import { offerorTable } from '../schema/offeror'
import { mapOfferorStatus, mapOfferorType } from './mappers/enums-mappers'

const EXCEL_FILE_PATH = 'excels/oferentes.xlsx'

const cleanAddressNumber = (value: string | null): string | null => {
  if (!value) return null

  return value.replace(/\.0$/, '')
}

const processRutForSeeds = (rut: string | null): string | null => {
  if (!rut) {
    return null
  }

  const cleanedRut = rut.startsWith('0') ? rut.slice(1) : rut
  const normalizedRut = onlyHyphenRut(cleanedRut)

  if (!normalizedRut) {
    return cleanedRut
  }

  return normalizedRut
}

const emptyStringToNull = (value: string | null): string | null => {
  return value === '' ? null : value
}

const seedOfferors = async () => {
  const filePath = path.join(__dirname, EXCEL_FILE_PATH)
  const workbook = XLSX.readFile(filePath)

  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  const rawOfferorsData = jsonData.map((row) => ({
    displayId: Number(row.ofe_cod),
    name: String(row.ofe_nom),
    legalName: String(row.ofe_razon),
    rut: String(row.ofe_rut),
    type: String(row.otp_cod),
    status: String(row.oes_cod),
    addressStreet: String(row.ofe_dir_calle),
    addressNumber: String(row.ofe_dir_num),
    addressNotes: String(row.ofe_dir_obs),
    legalRepresentativeName: String(row.ofe_rep_legal_nom),
    legalRepresentativeRut: String(row.ofe_rep_legal_rut),
    commune: 'LO_BARNECHEA',
    region: 'METROPOLITANA_DE_SANTIAGO',
  }))

  const offerorsToInsert = rawOfferorsData.map((row) => ({
    data: {
      displayId: row.displayId,
      name: row.name || 'Sin nombre',
      legalName: emptyStringToNull(row.legalName) || row.name || 'Sin razón social',
      rut: processRutForSeeds(emptyStringToNull(row.rut)),
      type: mapOfferorType(row.type),
      status: mapOfferorStatus(row.status),
      distributionChannels: [DistributionChannel.SAN_BERNARDO_WAREHOUSE],
      addressStreet: emptyStringToNull(row.addressStreet),
      addressNumber: cleanAddressNumber(emptyStringToNull(row.addressNumber)),
      addressNotes: emptyStringToNull(row.addressNotes),
      legalRepresentativeName: emptyStringToNull(row.legalRepresentativeName),
      legalRepresentativeRut: processRutForSeeds(emptyStringToNull(row.legalRepresentativeRut)),
      legalRepresentativePhone: null,
      legalRepresentativeEmail: null,
      coordLat: null,
      coordLng: null,
      commune: emptyStringToNull(row.commune) as Commune,
      region: emptyStringToNull(row.region) as Region,
    },
  }))

  await dbClient
    .insert(offerorTable)
    .values(offerorsToInsert.map((o) => o.data))
    .returning({ id: offerorTable.id })
}

const seed = async () => {
  await seedOfferors()
}

export default seed
