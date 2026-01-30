import { buildFullAddress } from 'string'

import { KeyValuePair } from 'ui'

import { GetOfferorDetailResponse } from '../_fetchers/use-get-offeror-detail.fetcher'

export function mapOfferorDetailsToKeyValuePair(
  offerorDetails?: GetOfferorDetailResponse,
): KeyValuePair[] | undefined {
  if (!offerorDetails) return undefined

  return [
    { label: 'Rut', value: offerorDetails?.rut ?? '-' },
    { label: 'Nombre', value: offerorDetails?.name ?? '-' },
    { label: 'Razón', value: offerorDetails?.legalName ?? '-' },
    {
      label: 'Dirección',
      value:
        buildFullAddress({
          street: offerorDetails?.addressStreet,
          number: offerorDetails?.addressNumber,
          commune: offerorDetails?.commune,
          region: offerorDetails?.region,
        }) || '-',
    },
    { label: 'Rep. Legal', value: offerorDetails?.legalRepresentativeName ?? '-' },
    { label: 'Rut rep. Legal', value: offerorDetails?.legalRepresentativeRut ?? '-' },
  ]
}
