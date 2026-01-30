import { OfferItemRepository, WarehouseInventoryItemRepository } from 'database/repositories'

export interface InventoryStatsResult {
  totalProducts: number
  todayWastedProducts: number
  todayOfferedBoxes: number
  expiredProducts: number
}

export const getInventoryStatsUseCase = async (): Promise<InventoryStatsResult> => {
  const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()
  const offerItemRepository = new OfferItemRepository()

  const stats = await warehouseInventoryItemRepository.getInventoryStats()
  const offerItemsStats = await offerItemRepository.count({ filters: { date: new Date().toISOString().split('T')[0] } })

  return {
    totalProducts: stats.totalProducts,
    todayWastedProducts: stats.todayWastedProducts,
    todayOfferedBoxes: offerItemsStats,
    expiredProducts: stats.expiredProducts,
  }
}
