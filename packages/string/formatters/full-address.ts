import { Commune, Region } from 'domain-clean/enums'
import { communeTranslation, regionTranslation } from 'translations'

import { capitalizeSentence } from './capitalize-sentence'

interface AddressParts {
  street?: string | null
  number?: string | null
  commune?: Commune | null
  region?: Region | null
  country?: string | null
}

export function buildFullAddress(parts: AddressParts) {
  const { street, number, commune, region, country } = parts
  const chunks = []

  if (street || number) {
    const base = [capitalizeSentence(street?.trim()), number?.trim()].filter(Boolean).join(' ')
    if (base) chunks.push(base)
  }

  if (commune) {
    chunks.push(communeTranslation[commune])
  }

  if (region) {
    chunks.push(regionTranslation[region])
  }

  if (country) {
    chunks.push(country)
  }

  return chunks.filter(Boolean).join(', ')
}
