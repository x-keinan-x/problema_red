import { InternalSku } from 'domain-clean/internal-sku/internal-sku.entity'

import { KeyValuePair } from 'ui'

export function mapInternalSkuToKeyValuePair(
  internalSku?: InternalSku,
): KeyValuePair[] | undefined {
  if (!internalSku) return undefined

  return [
    {
      label: 'Producto',
      value: internalSku.product?.name ?? '-',
    },
    {
      label: 'Glosa',
      value: internalSku.internalSkuDetail?.gloss ?? '-',
    },
    {
      label: 'Aplica Centro Canasta',
      value: internalSku.internalSkuDetail?.appliesCenterBasket ? 'Sí' : 'No',
    },
    {
      label: 'Aplica No Canasta',
      value: internalSku.internalSkuDetail?.appliesNoBasket ? 'Sí' : 'No',
    },
    {
      label: 'Aplica Colación',
      value: internalSku.internalSkuDetail?.appliesCollation ? 'Sí' : 'No',
    },
    {
      label: 'Ubicación inventario',
      value: internalSku.internalSkuDetail?.inventoryLocation ?? '-',
    },
    {
      label: 'Sububicación',
      value: internalSku.internalSkuDetail?.inventorySubLocation ?? '-',
    },
  ]
}
