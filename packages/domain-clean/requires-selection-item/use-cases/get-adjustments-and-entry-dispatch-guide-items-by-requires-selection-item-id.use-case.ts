import {
  EntryDispatchGuideItemRepository,
  RequiresSelectionItemAdjustmentRepository,
} from 'database/repositories'

import { EntryDispatchGuideItemPlain } from '../../entry-dispatch-guide-item/entry-dispatch-guide-item.entity'
import { RequiresSelectionItemAdjustmentPlain } from '../../requires-selection-item-adjustment/requires-selection-item-adjustment.entity'

export interface getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCaseResult {
  requiresSelectionItemAdjustments: RequiresSelectionItemAdjustmentPlain[]
  entryDispatchGuideItems: EntryDispatchGuideItemPlain[]
}

export const getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCase = async (
  id: string,
) => {
  const requiresSelectionItemAdjustmentRepository = new RequiresSelectionItemAdjustmentRepository()
  const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()

  const requiresSelectionItemAdjustments =
    await requiresSelectionItemAdjustmentRepository.findManyByRequiresSelectionItemId(id)

  const entryDispatchGuideItems =
    await entryDispatchGuideItemRepository.findManyByRequiresSelectionItemId(id, {
      packaging: true,
    })

  return { requiresSelectionItemAdjustments, entryDispatchGuideItems }
}
