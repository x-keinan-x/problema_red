import { communeTranslation, regionTranslation } from 'translations/enums'

import { Commune } from '../enums/commune'
import { Region } from '../enums/region'
import { getCommunesByRegion } from '../enums/region-commune-matcher'

export interface RegionOption {
  value: Region
  label: string
}

export interface CommuneOption {
  value: Commune
  label: string
}

export const getRegionOptions = (): RegionOption[] => {
  return Object.values(Region)
    .map((region) => ({
      value: region,
      label: regionTranslation[region],
    }))
    .sort((a, b) => a.label.localeCompare(b.label))
}

export const getCommuneOptionsByRegion = (region: Region): CommuneOption[] => {
  const communes = getCommunesByRegion(region)

  return communes.map((commune) => ({
    value: commune,
    label: communeTranslation[commune],
  }))
}
