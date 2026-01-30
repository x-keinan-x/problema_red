import {
  EntryDispatchGuideItemRepository,
  EntryDispatchGuideRepository,
  InventoryAdjustmentRepository,
  InventoryAdjustmentGroupRepository,
  unitOfWork,
  WarehouseInventoryItemRepository,
} from 'database'
import { EntryDispatchGuideItemInput, InventoryAdjustmentInput } from 'database/schema'

import { getEntryDispatchGuideByNumberAndOfferorIdUseCase } from '../../entry-dispatch-guide/use-cases/get-by-number-and-offeror.use-case'
import { hasItemWithInternalSkuIdEntryDispatchGuideUseCase } from '../../entry-dispatch-guide/use-cases/has-item-with-internal-sku-id.use-case'
import { AdjustmentType, DistributionChannel, WarehouseInventoryItemStatus } from '../../enums'
import { getCurrentUserUseCase } from '../../user/use-cases/get-current-user.use-case'

export interface CreateEntryDispatchGuideItemWithAdjustmentUseCaseParams {
  data: Omit<EntryDispatchGuideItemInput, 'entryDispatchGuideId'> & {
    entryDispatchGuideNumber: number
    offerorId: string
  }
  inventoryAdjustmentData: Omit<InventoryAdjustmentInput, 'warehouseInventoryItemId'>
}

export const createEntryDispatchGuideItemWithAdjustmentUseCase = async (
  params: CreateEntryDispatchGuideItemWithAdjustmentUseCaseParams,
) => {
  const { data, inventoryAdjustmentData } = params

  const user = await getCurrentUserUseCase()
  if (!user) {
    return {
      success: false,
      message: 'Usuario no encontrado',
      data: null,
    }
  }

  const guide = await getEntryDispatchGuideByNumberAndOfferorIdUseCase({
    guideNumber: data.entryDispatchGuideNumber,
    offerorId: data.offerorId,
  })
  if (!guide) {
    return {
      success: false,
      message: 'No existe ninguna guía de despacho con ese número',
    }
  }

  const dataWithGuideId = {
    ...data,
    entryDispatchGuideId: guide.id,
  }

  const hasItemWithInternalSkuId = await hasItemWithInternalSkuIdEntryDispatchGuideUseCase(
    guide.id,
    data.internalSkuId,
  )
  if (hasItemWithInternalSkuId) {
    return {
      success: false,
      message: 'Esa guía de despacho ya tiene dicho SKU asignado',
    }
  }

  return await unitOfWork.startTransaction(async (tx) => {
    const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
    const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()
    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()
    const inventoryAdjustmentGroupRepository = new InventoryAdjustmentGroupRepository()
    const inventoryAdjustmentRepository = new InventoryAdjustmentRepository()

    entryDispatchGuideRepository.setContext(tx)
    entryDispatchGuideItemRepository.setContext(tx)
    warehouseInventoryItemRepository.setContext(tx)
    inventoryAdjustmentGroupRepository.setContext(tx)
    inventoryAdjustmentRepository.setContext(tx)

    const entryDispatchGuideItem = await entryDispatchGuideItemRepository.create(dataWithGuideId)
    const warehouseInventoryItem = await warehouseInventoryItemRepository.create({
      entryDispatchGuideItemId: entryDispatchGuideItem.id,
      SKUId: data.internalSkuId,
      status: WarehouseInventoryItemStatus.DRAFT,
      quantity: inventoryAdjustmentData.quantity,
      availableQuantity: inventoryAdjustmentData.quantity,
      reservedQuantity: 0,
      assignedQuantity: 0,
      exitChannel: DistributionChannel.SAN_BERNARDO_WAREHOUSE,
    })
    const inventoryAdjustmentGroup = await inventoryAdjustmentGroupRepository.create({
      adjustmentType: AdjustmentType.POSITIVE,
      createdBy: inventoryAdjustmentData.createdBy,
    })
    await inventoryAdjustmentRepository.create({
      ...inventoryAdjustmentData,
      inventoryAdjustmentGroupId: inventoryAdjustmentGroup.id,
      warehouseInventoryItemId: warehouseInventoryItem.id,
    })

    const entryDispatchGuideItemsWeight =
      await entryDispatchGuideRepository.getTotalEntryDispatchGuideItemsWeightByGuideId(
        dataWithGuideId.entryDispatchGuideId,
      )

    const requiresSelectionItemsWeight =
      await entryDispatchGuideRepository.getTotalRequiresSelectionItemsWeightByGuideId(
        dataWithGuideId.entryDispatchGuideId,
      )

    await entryDispatchGuideRepository.updateGuideWeight(
      dataWithGuideId.entryDispatchGuideId,
      entryDispatchGuideItemsWeight + requiresSelectionItemsWeight,
    )

    return entryDispatchGuideItem
  })
}
