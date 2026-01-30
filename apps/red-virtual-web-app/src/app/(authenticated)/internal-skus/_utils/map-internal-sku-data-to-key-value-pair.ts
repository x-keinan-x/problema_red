import { KeyValuePair } from 'ui'

import { InternalSkuColumns } from '../_components/internal-sku-list.columns'

export function mapInternalSkuDataToKeyValuePair(
  internalSkus?: InternalSkuColumns,
): KeyValuePair[] | undefined {
  if (!internalSkus) return undefined

  return [
    {
      label: 'Código Sku interno',
      value: internalSkus?.code ?? '-',
    },
    {
      label: 'Glosa',
      value: internalSkus?.gloss ?? '-',
    },
    {
      label: 'Glosa certificado',
      value: internalSkus?.certificateGloss ?? '-',
    },
    {
      label: 'Aplica canasta',
      value: internalSkus?.appliesCenterBasket ? 'Sí' : 'No',
    },
    {
      label: 'Aplica colación',
      value: internalSkus?.appliesCollation ? 'Sí' : 'No',
    },
  ]
}
