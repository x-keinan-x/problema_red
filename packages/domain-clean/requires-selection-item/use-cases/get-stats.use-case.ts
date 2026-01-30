import { RequiresSelectionItemRepository } from 'database/repositories'

export interface RequiresSelectionItemStatsResult {
  countPending: number
  countInProgress: number
  countCompleted: number
}

export const getRequiresSelectionItemStatsUseCase =
  async (): Promise<RequiresSelectionItemStatsResult> => {
    const requiresSelectionItemRepository = new RequiresSelectionItemRepository()
    const stats = await requiresSelectionItemRepository.getRequiresSelectionItemStats()

    return {
      countPending: stats.countPending,
      countInProgress: stats.countInProgress,
      countCompleted: stats.countCompleted,
    }
  }
