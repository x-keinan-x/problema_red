import { OfferorStoreSchema } from 'domain-clean/offeror-store/offeror-store.entity'
import { buildFullAddress } from 'string'
import { offerorStoreStatusTranslation } from 'translations'
import { z } from 'zod'

import { KeyValuePair } from 'ui'

export function mapOfferorStoreDetailsToKeyValuePair(
  offerorStoreDetails?: z.infer<typeof OfferorStoreSchema>,
): KeyValuePair[] | undefined {
  if (!offerorStoreDetails) return undefined

  return [
    { label: 'Nombre', value: offerorStoreDetails?.name ?? '—' },
    {
      label: 'Dirección',
      value:
        buildFullAddress({
          street: offerorStoreDetails?.addressStreet,
          number: offerorStoreDetails?.addressNumber,
          commune: offerorStoreDetails?.commune,
          region: offerorStoreDetails?.region,
        }) || '—',
    },
    { label: 'Código Interno', value: offerorStoreDetails?.internalCode?.toString() ?? '—' },
    {
      label: 'Estado',
      value: offerorStoreDetails?.status
        ? offerorStoreStatusTranslation[offerorStoreDetails.status]
        : '—',
    },
  ]
}
