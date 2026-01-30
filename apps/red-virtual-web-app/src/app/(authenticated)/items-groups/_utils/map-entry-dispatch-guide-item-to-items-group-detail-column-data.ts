import { format } from 'date-fns'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'

import { ItemsGroupDetailColumns } from '../_components/items-group-detail.columns'

export const mapEntryDispatchGuideItemToItemsGroupDetailColumnData = (
  entryDispatchGuideItems: EntryDispatchGuideItem[],
): ItemsGroupDetailColumns[] => {
  return entryDispatchGuideItems.map((entryDispatchGuideItem) => {
    const formattedDate = entryDispatchGuideItem.expirationDate
      ? format(entryDispatchGuideItem.expirationDate, 'dd/MM/yyyy')
      : '-'

    return {
      id: entryDispatchGuideItem.id,
      skuCode: entryDispatchGuideItem.internalSku?.code ?? '-',
      skuGloss: entryDispatchGuideItem.internalSku?.internalSkuDetail?.gloss ?? '-',
      packagingName: entryDispatchGuideItem.packaging?.description ?? '-',
      expirationDate: formattedDate,
      quantity: entryDispatchGuideItem.quantity ?? 0,
    }
  })
}
