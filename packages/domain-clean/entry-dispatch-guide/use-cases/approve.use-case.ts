import {
  EntryDispatchGuideRepository,
  EntryDispatchGuideItemRepository,
  unitOfWork,
  WarehouseInventoryItemRepository,
} from 'database'

import { EntryDispatchGuideStatus } from '../../enums'

export const approveEntryDispatchGuideUseCase = async (id: string) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
    const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()
    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

    entryDispatchGuideRepository.setContext(tx)
    entryDispatchGuideItemRepository.setContext(tx)
    warehouseInventoryItemRepository.setContext(tx)

    const entryDispatchGuide = await entryDispatchGuideRepository.update({
      id,
      status: EntryDispatchGuideStatus.APPROVED_AND_CLOSED,
    })

    const entryDispatchGuideItems = await entryDispatchGuideItemRepository.list({
      filters: { entryDispatchGuideId: id },
    })

    const warehouseItemsInput = entryDispatchGuideItems.map((item) => ({
      entryDispatchGuideItemId: item.id,
      SKUId: item.internalSkuId,
      quantity: item.quantity,
      availableQuantity: item.quantity,
      reservedQuantity: 0,
      assignedQuantity: 0,
      dueDate: item.expirationDate,
    }))

    await warehouseInventoryItemRepository.createMany(warehouseItemsInput)

    return entryDispatchGuide
  })
}
