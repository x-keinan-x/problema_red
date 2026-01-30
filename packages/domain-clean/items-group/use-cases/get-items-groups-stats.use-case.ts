import { ItemsGroupRepository } from 'database/repositories'

export interface ItemsGroupStatsResult {
  countFood: number
  countNonFood: number
  countCreated: number
}

export const getItemsGroupStatsUseCase = async (): Promise<ItemsGroupStatsResult> => {
  const itemsGroupRepository = new ItemsGroupRepository()
  const stats = await itemsGroupRepository.getItemsGroupStats()

  return {
    countFood: stats.countFood,
    countNonFood: stats.countNonFood,
    countCreated: stats.countCreated,
  }
}
