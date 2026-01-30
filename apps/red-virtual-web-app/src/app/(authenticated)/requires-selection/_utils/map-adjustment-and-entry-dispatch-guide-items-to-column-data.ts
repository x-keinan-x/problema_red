import { AdjustmentType, SelectedItemEntryType } from 'domain-clean/enums'
import { getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCaseResult } from 'domain-clean/requires-selection-item/use-cases/get-adjustments-and-entry-dispatch-guide-items-by-requires-selection-item-id.use-case'

export const mapAdjustmentAndEntryDispatchGuideItemsToColumnData = (
  data?: getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCaseResult,
) => {
  if (!data) return []

  const entryItems =
    data.entryDispatchGuideItems?.map((entryDispatchGuideItem) => ({
      id: entryDispatchGuideItem.id,
      displayId: String(entryDispatchGuideItem.displayId),
      createdAt: entryDispatchGuideItem.createdAt,
      quantity: entryDispatchGuideItem.quantity,
      entryType: SelectedItemEntryType.SELECTED,
      packaging: entryDispatchGuideItem.packaging?.description ?? '',
    })) || []

  const requiresSelectionItems =
    data.requiresSelectionItemAdjustments?.map((requiresSelection) => ({
      id: requiresSelection.id,
      displayId: String(requiresSelection.displayId),
      createdAt: requiresSelection.createdAt,
      quantity: requiresSelection.quantity,
      entryType:
        requiresSelection.adjustmentType === AdjustmentType.NEGATIVE
          ? SelectedItemEntryType.DEPLETED
          : SelectedItemEntryType.EXCESS,
      packaging: 'No aplica',
    })) || []

  const combined = [...entryItems, ...requiresSelectionItems]

  combined.sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  return combined
}
