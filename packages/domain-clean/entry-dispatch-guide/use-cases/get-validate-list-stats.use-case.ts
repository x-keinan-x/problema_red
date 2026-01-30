import { EntryDispatchGuideRepository } from 'database/repositories'

export interface ValidateEntryDispatchGuideStatsResult {
  countNoRequiresReissue: number
  countRequiresReissue: number
  countPendingValidation: number
}

export const getValidateEntryDispatchGuideStatsUseCase =
  async (): Promise<ValidateEntryDispatchGuideStatsResult> => {
    const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
    const stats = await entryDispatchGuideRepository.getValidateEntryDispatchGuideStats()

    return {
      countNoRequiresReissue: stats.countNoRequiresReissue,
      countRequiresReissue: stats.countRequiresReissue,
      countPendingValidation: stats.countPendingValidation,
    }
  }
