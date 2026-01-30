import {
  socialOrganizationTypeTranslation,
  communeTranslation,
  regionTranslation,
} from 'translations'

import { KeyValuePair } from 'ui'

import { GetSocialOrganizationDetailResponse } from '../_fetchers/use-get-social-organization-detail.fetcher'

export const socialOrganizationDataToRowInformation = (
  data?: GetSocialOrganizationDetailResponse,
): KeyValuePair[] => {
  if (!data) return []

  const addressParts = []
  if (data.addressStreet) addressParts.push(data.addressStreet)
  if (data.addressNumber) addressParts.push(data.addressNumber)
  const streetAddress = addressParts.join(' ')

  const locationParts = []
  if (data.commune) locationParts.push(communeTranslation[data.commune])
  if (data.region) locationParts.push(regionTranslation[data.region])
  const location = locationParts.join(', ')

  const rowsInfo: KeyValuePair[] = [
    { label: 'Nombre', value: data.name ?? '-' },
    { label: 'Razón Social', value: data.legalName ?? '-' },
    { label: 'Tipo', value: socialOrganizationTypeTranslation[data.type ?? '-'] },
    { label: 'Descripción', value: data.description?.label ?? '-' },
    { label: 'Motivo de inactividad', value: data.disabledReason ?? '-' },
    { label: 'Giro', value: data.activity ?? '-' },
    {
      label: 'Dirección',
      value: [streetAddress || '-', location || '-'].filter(Boolean).join(', ') || '-',
    },
    { label: 'Fecha incorporación', value: data.inclusionDate ?? '-' },
    { label: 'Nº Resolución', value: data.resolutionNumber ?? '-' },
    { label: 'Fecha Resolución', value: data.resolutionDate ?? '-' },
    { label: 'Representante legal — Nombre', value: data.legalRepresentativeName ?? '-' },
    { label: 'Representante legal — RUT', value: data.legalRepresentativeRUT ?? '-' },
    { label: 'Representante legal — Email', value: data.legalRepresentativeEmail ?? '-' },
    { label: 'Coordenada X', value: data.coordLat ?? '-' },
    { label: 'Coordenada Y', value: data.coordLng ?? '-' },
  ]

  return rowsInfo
}
