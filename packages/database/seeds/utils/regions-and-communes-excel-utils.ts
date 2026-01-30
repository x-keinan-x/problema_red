import { Commune, Region } from 'domain-clean/enums'

const SPECIFIC_ENUM_CASES: Record<string, string> = {
  // Regions
  BIO_BIO: 'BIOBIO',
  LIBERTADOR_GRAL_BERNARDO_OHIGGINS: 'LIBERTADOR_GENERAL_BERNARDO_O_HIGGINS',
  AYSEN_DEL_GRAL_CARLOS_IBANEZ_DEL_CAMPO: 'AYSEN_DEL_GENERAL_CARLOS_IBANEZ_DEL_CAMPO',
  MAGALLANES_Y_LA_ANTARTICA_CHILENA: 'MAGALLANES_Y_DE_LA_ANTARTICA_CHILENA',

  // Comunnes
  MARCHIGUE: 'MARCHIHUE',
  LA_CALERA: 'CALERA',
  LLAY_LLAY: 'LLAILLAY',
  CABO_DE_HORNOS: 'CABO_DE_HORNOS_EX_NAVARINO',
}

const normalizeToEnumKey = (value: string) => {
  const normalized = value
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z0-9 ]/g, '')
    .replace(/\s+/g, '_')

  return SPECIFIC_ENUM_CASES[normalized] ?? normalized
}

const stripRegionPrefix = (value: string) =>
  value.replace(/^(N[°º]\s*)?([IVXLCDM]+\s+)?REGI[ÓO]N(\s+(DE(L| LA)?))?\s*/i, '')

export const mapRegionFromExcel = (value: string): Region => {
  const cleaned = stripRegionPrefix(value)
  const enumKey = normalizeToEnumKey(cleaned)

  if (!(enumKey in Region)) {
    throw new Error(`Región no compatible con enum Region: "${value}" → "${enumKey}"`)
  }

  return Region[enumKey as keyof typeof Region]
}

export const mapCommuneFromExcel = (value: string): Commune => {
  const enumKey = normalizeToEnumKey(value)

  if (!(enumKey in Commune)) {
    throw new Error(`Comuna no compatible con enum Commune: "${value}" → "${enumKey}"`)
  }

  return Commune[enumKey as keyof typeof Commune]
}
