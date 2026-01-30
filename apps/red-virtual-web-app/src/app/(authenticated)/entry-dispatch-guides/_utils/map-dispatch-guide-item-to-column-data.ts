import { formatDateToDDMMYYYY } from 'dates'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'
import { RequiresSelectionItem } from 'domain-clean/requires-selection-item/requires-selection-item.entity'

import { KeyValuePair } from 'ui'

import { EntryDispatchGuideItemColumnsData } from '../_components/entry-dispatch-guide-items-list.columns'

export const entryDispatchGuideItemsAsColumnsData = (data?: {
  entryDispatchGuideItems: EntryDispatchGuideItem[]
  requiresSelectionItems: RequiresSelectionItem[]
}) => {
  if (!data) return []

  const entryItems =
    data.entryDispatchGuideItems?.map((entryDispatchGuideItem) => ({
      id: entryDispatchGuideItem.id,
      code: entryDispatchGuideItem.internalSku?.code || '-',
      gloss: entryDispatchGuideItem.internalSku?.internalSkuDetail?.gloss || '-',
      packagingDescription: entryDispatchGuideItem.packaging?.description || '-',
      packagingDivisible: String(entryDispatchGuideItem.packaging?.divisible) || '-',
      expirationDate: entryDispatchGuideItem.expirationDate || '-',
      itemQuantity: entryDispatchGuideItem.quantity || 0,
      packagingQuantity: entryDispatchGuideItem.packaging?.quantity || 0,
      volumeWeight: entryDispatchGuideItem.internalSku?.internalSkuDetail?.volumeWeight || 0,
      requiresSelection: false,
    })) || []

  const requiresSelectionItems =
    data.requiresSelectionItems?.map((requiresSelection) => ({
      id: requiresSelection.id,
      code: requiresSelection.internalSku?.code || '-',
      gloss: requiresSelection.internalSku?.internalSkuDetail?.gloss || '-',
      packagingDescription: '1 Kg',
      packagingDivisible: '1',
      expirationDate: requiresSelection.expirationDate ?? '-',
      itemQuantity: requiresSelection.quantity,
      packagingQuantity: 1,
      volumeWeight: 1,
      requiresSelection: true,
    })) || []

  return [...entryItems, ...requiresSelectionItems]
}

export const getEntryDispatchGuideItemsAccordionData = (
  data: EntryDispatchGuideItemColumnsData,
): KeyValuePair[] => [
  { label: 'Sku', value: data.code ?? '-' },
  { label: 'Glosa', value: data.gloss ?? '-' },
  { label: 'Embalaje', value: data.packagingDescription ?? '-' },
  { label: 'Cantidad', value: String(data.itemQuantity) ?? '-' },
  { label: 'Divisible por', value: data.packagingDivisible ?? '-' },
  {
    label: 'Peso',
    value: String(data.itemQuantity * data.volumeWeight * data.packagingQuantity) ?? '-',
  },
  { label: 'Peso unidad', value: String(data.volumeWeight) ?? '-' },
  { label: 'Vencimiento', value: formatDateToDDMMYYYY(data.expirationDate) ?? '-' },
]
