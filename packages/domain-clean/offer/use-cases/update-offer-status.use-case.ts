import {
  OfferRepository,
  CenterSupplyRequestRepository,
  CenterInventoryItemRepository,
  WarehouseInventoryItemRepository,
  unitOfWork,
} from 'database'

import { CenterSupplyRequestStatus, OfferStatus } from '../../enums'
import { getCurrentUserUseCase } from '../../user/use-cases/get-current-user.use-case'

export interface UpdateOfferStatusParams {
  offerId: string
  centerSupplyRequestId: string
  status: OfferStatus
}

export const updateOfferStatusUseCase = async (params: UpdateOfferStatusParams) => {
  const user = await getCurrentUserUseCase()

  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  return await unitOfWork.startTransaction(async (tx) => {
    const offerRepository = new OfferRepository()
    const centerSupplyRequestRepository = new CenterSupplyRequestRepository()
    const centerInventoryItemRepository = new CenterInventoryItemRepository()
    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

    offerRepository.setContext(tx)
    centerSupplyRequestRepository.setContext(tx)
    centerInventoryItemRepository.setContext(tx)
    warehouseInventoryItemRepository.setContext(tx)

    const updateData: {
      status: OfferStatus
      acceptedAt?: string
      acceptedBy?: string
      cancelledAt?: string
    } = {
      status: params.status,
    }

    if (params.status === OfferStatus.ACCEPTED) {
      updateData.acceptedAt = new Date().toISOString()
      updateData.acceptedBy = user.id

      await centerSupplyRequestRepository.update(
        params.centerSupplyRequestId,
        { status: CenterSupplyRequestStatus.ACCEPTED }
      )
      await centerInventoryItemRepository.updateMany(
        params.centerSupplyRequestId,
        { isAssigned: true }
      )

    } else if (params.status === OfferStatus.CANCELLED) {
      updateData.cancelledAt = new Date().toISOString()

      const centerInventoryItems = await centerInventoryItemRepository.findByCenterSupplyRequestId(params.centerSupplyRequestId)
      await centerSupplyRequestRepository.update(
        params.centerSupplyRequestId,
        { status: CenterSupplyRequestStatus.REJECTED }
      )

      await Promise.all(
        centerInventoryItems.map((item) => {
          return warehouseInventoryItemRepository.update({
            id: item.warehouseInventoryItemId,
            availableQuantity: (item.warehouseInventoryItem?.availableQuantity || 0) + item.stock,
            assignedQuantity: (item.warehouseInventoryItem?.assignedQuantity || 0) - item.stock,
          })
        })
      )

      await centerInventoryItemRepository.deleteMany(params.centerSupplyRequestId)
    }

    const updatedOffer = await offerRepository.update({
      id: params.offerId,
      ...updateData
    })

    return updatedOffer
  })
}
