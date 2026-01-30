import { 
  CenterOfferRepository, 
  OfferRepository, 
  OfferItemRepository, 
  WarehouseInventoryItemRepository,
  CenterInventoryItemRepository,
  unitOfWork
} from 'database'

import { OfferStatus, OfferType, DistributionChannel } from '../../enums'

type CreateCenterOfferItem = {
  skuId: string
  quantity: number
  daysCovered: number
  deliveryDate: string
  dueDate: string
}

type CreateCenterOfferData = {
  centerId: string
  channel: DistributionChannel
  observations?: string
  type: OfferType
  items: CreateCenterOfferItem[]
}

export const createCenterOfferUseCase = async (data: CreateCenterOfferData) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const centerOfferRepository = new CenterOfferRepository()
    const offerRepository = new OfferRepository()
    const offerItemRepository = new OfferItemRepository()
    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()
    const centerInventoryItemRepository = new CenterInventoryItemRepository()

    centerOfferRepository.setContext(tx)
    offerRepository.setContext(tx)
    offerItemRepository.setContext(tx)
    warehouseInventoryItemRepository.setContext(tx)
    centerInventoryItemRepository.setContext(tx)

    const offer = await offerRepository.create({
      status: OfferStatus.PENDING,
      type: data.type,
      observations: data.observations,
    })

    const centerOffer = await centerOfferRepository.create({
      offerId: offer.id,
      channel: data.channel,
    })

    const processItemPromises = data.items.map(async (item) => {
      const warehouseItem = await warehouseInventoryItemRepository.findBySkuAndDueDate(
        item.skuId,
        item.dueDate
      )
      
      if (!warehouseItem) {
        throw new Error(`Warehouse inventory item with SKU ${item.skuId} not found`)
      }

      if (!warehouseItem.SKUId) {
        throw new Error(`Warehouse inventory item with SKU ${item.skuId} has no SKUId`)
      }

      const availableQuantity = warehouseItem.availableQuantity || 0
      if (availableQuantity < item.quantity) {
        throw new Error(`Insufficient available quantity for SKU ${item.skuId}. Available: ${availableQuantity}, Requested: ${item.quantity}`)
      }

      await warehouseInventoryItemRepository.update({
        id: warehouseItem.id,
        availableQuantity: availableQuantity - item.quantity,
        assignedQuantity: (warehouseItem.assignedQuantity || 0) + item.quantity,
      })

      await offerItemRepository.create({
        warehouseInventoryItemId: warehouseItem.id,
        offerId: offer.id,
        quantity: item.quantity,
        isAssigned: false,
        assignedAt: null,
      })

      const existingCenterItem = await centerInventoryItemRepository.findByWarehouseInventoryItemIdAndDueDate(
        data.centerId,
        warehouseItem.id,
        warehouseItem.dueDate
      )

      if (existingCenterItem) {
        await centerInventoryItemRepository.update({
          id: existingCenterItem.id,
          stock: existingCenterItem.stock + item.quantity,
        })
      } else {
        await centerInventoryItemRepository.create({
          centerId: data.centerId,
          warehouseInventoryItemId: warehouseItem.id,
          dueDate: warehouseItem.dueDate,
          deliveryDate: item.deliveryDate,
          stock: item.quantity,
          daysCovered: item.daysCovered,
        })
      }
    })

    await Promise.all(processItemPromises)

    return {
      centerOffer,
      offer,
      itemsCount: data.items.length
    }
  })
}
