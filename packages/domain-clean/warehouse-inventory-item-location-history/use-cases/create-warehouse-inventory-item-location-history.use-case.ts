import { WarehouseInventoryItemLocationHistoryRepository, WarehouseInventoryItemRepository, unitOfWork } from 'database'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export interface CreateWarehouseInventoryItemLocationHistoryUseCaseParams {
  warehouseInventoryItemId: string
  fromLocationId: string
  fromSublocationId: string
  toLocationId: string
  toSublocationId?: string
}

export const createWarehouseInventoryItemLocationHistoryUseCase = async (
  params: CreateWarehouseInventoryItemLocationHistoryUseCaseParams,
) => {
  const user = await getCurrentUserUseCase()

  if (!user) {
    throw new Error('User not found')
  }

  return await unitOfWork.startTransaction(async (tx) => {
    const warehouseInventoryItemLocationHistoryRepository = new WarehouseInventoryItemLocationHistoryRepository()
    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

    warehouseInventoryItemLocationHistoryRepository.setContext(tx)
    warehouseInventoryItemRepository.setContext(tx)

    const history = await warehouseInventoryItemLocationHistoryRepository.create({
      warehouseInventoryItemId: params.warehouseInventoryItemId,
      fromLocationId: params.fromLocationId,
      fromSublocationId: params.fromSublocationId,
      toLocationId: params.toLocationId,
      createdBy: user.id,
    })

    if (params.toSublocationId) {
      await warehouseInventoryItemRepository.update({
        id: params.warehouseInventoryItemId,
        warehouseSublocationId: params.toSublocationId,
      })
    }

    return history
  })
}
