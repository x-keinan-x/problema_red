import {
  EntryDispatchGuideItemRepository,
  EntryDispatchGuideRepository,
  RequiresSelectionItemRepository,
  unitOfWork,
  WarehouseInventoryItemRepository,
} from 'database'
import { EntryDispatchGuideItemInput } from 'database/schema'

import { DistributionChannel, WarehouseInventoryItemStatus } from '../../enums'

export const createEntryDispatchGuideItemWithWarehouseInventoryItemUseCase = async (
  data: EntryDispatchGuideItemInput,
) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
    const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()
    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()
    const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

    entryDispatchGuideRepository.setContext(tx)
    entryDispatchGuideItemRepository.setContext(tx)
    warehouseInventoryItemRepository.setContext(tx)
    requiresSelectionItemRepository.setContext(tx)

    const entryDispatchGuideItem = await entryDispatchGuideItemRepository.create(data)
    await warehouseInventoryItemRepository.create({
      entryDispatchGuideItemId: entryDispatchGuideItem.id,
      SKUId: data.internalSkuId,
      status: WarehouseInventoryItemStatus.ACTIVE,
      quantity: data.quantity,
      availableQuantity: data.quantity,
      reservedQuantity: 0,
      assignedQuantity: 0,
      exitChannel: DistributionChannel.SAN_BERNARDO_WAREHOUSE,
    })

    const entryDispatchGuideItemsWeight =
      await entryDispatchGuideRepository.getTotalEntryDispatchGuideItemsWeightByGuideId(
        data.entryDispatchGuideId,
      )

    const requiresSelectionItemsWeight =
      await entryDispatchGuideRepository.getTotalRequiresSelectionItemsWeightByGuideId(
        data.entryDispatchGuideId,
      )

    await entryDispatchGuideRepository.updateGuideWeight(
      data.entryDispatchGuideId,
      entryDispatchGuideItemsWeight + requiresSelectionItemsWeight,
    )

    if (data.requiresSelectionItemId) {
      await requiresSelectionItemRepository.incrementSelectedAmount({
        id: data.requiresSelectionItemId,
        amount: data.quantity,
      })
      await requiresSelectionItemRepository.updateStatusBasedOnSelectedAmount(
        data.requiresSelectionItemId,
      )
    }

    return entryDispatchGuideItem
  })
}
