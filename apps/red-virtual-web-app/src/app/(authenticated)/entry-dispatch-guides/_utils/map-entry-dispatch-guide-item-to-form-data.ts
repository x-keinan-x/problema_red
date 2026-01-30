import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'

import { EntryDispatchGuideItemFormSchema } from '../_components/forms/entry-dispatch-guide-item-form-schema'

export function mapEntryDispatchGuideItemToFormData(
  id: string,
  item: EntryDispatchGuideItem,
  requiresSelection: boolean,
): Partial<EntryDispatchGuideItemFormSchema> & { id: string } {
  return {
    id,
    offerorSku: item.offerorSkuCode ?? '',
    itemsGroupId: item.itemsGroupId ?? undefined,
    packagingId: item.packagingId ?? undefined,
    expirationDate: item.expirationDate ? new Date(item.expirationDate) : undefined,
    quantity: item.quantity ?? undefined,
    unitPrice: item.unitPrice ?? undefined,
    requiresSelection,
  }
}
