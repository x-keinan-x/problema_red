import { InternalSkuWithRelations } from 'database'

import { KeyValuePair } from 'ui'

export function mapInternalSkuWithRelationsToKeyValuePair(
  internalSkuWithRelations?: InternalSkuWithRelations,
): KeyValuePair[] | undefined {
  if (!internalSkuWithRelations) return undefined

  return [
    {
      label: 'Producto',
      value: internalSkuWithRelations.product?.name ?? '-',
    },
    {
      label: 'Glosa',
      value: internalSkuWithRelations.internalSkuDetail?.gloss ?? '-',
    },
    {
      label: 'Aplica Sellos',
      value: internalSkuWithRelations.internalSkuDetail?.appliesLabels ? 'Sí' : 'No',
    },
    {
      label: 'Aplica Centro Canasta',
      value: internalSkuWithRelations.internalSkuDetail?.appliesCenterBasket ? 'Sí' : 'No',
    },
    {
      label: 'Aplica No Canasta',
      value: internalSkuWithRelations.internalSkuDetail?.appliesNoBasket ? 'Sí' : 'No',
    },
    {
      label: 'Aplica Colación',
      value: internalSkuWithRelations.internalSkuDetail?.appliesCollation ? 'Sí' : 'No',
    },
    {
      label: 'Ubicación inventario',
      value: internalSkuWithRelations.internalSkuDetail?.inventoryLocation ?? '-',
    },
    {
      label: 'Sububicación',
      value: internalSkuWithRelations.internalSkuDetail?.inventorySubLocation ?? '-',
    },
  ]
}
