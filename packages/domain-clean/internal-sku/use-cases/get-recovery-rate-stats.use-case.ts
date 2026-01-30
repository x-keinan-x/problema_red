import { InternalSkuDetailRepository } from 'database/repositories'

export interface InternalSkuStatsResult {
  total: number
  exceptions: number
  exceptionRate: number
  avgRecoveryRate: number
}

export const getRecoveryRateStatsUseCase = async (): Promise<InternalSkuStatsResult> => {
  const internalSkuDetailRepository = new InternalSkuDetailRepository()
  const stats = await internalSkuDetailRepository.getRecoveryRateStats()

  return {
    total: stats.total,
    exceptions: stats.exceptions,
    exceptionRate: Number((stats.exceptionRate * 100).toFixed(2)),
    avgRecoveryRate: Number(stats.avgRecoveryRate.toFixed(2)),
  }
}
