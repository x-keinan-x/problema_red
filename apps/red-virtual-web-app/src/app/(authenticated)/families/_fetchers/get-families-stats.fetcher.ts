import { getFamiliesStatsUseCase } from 'domain-clean/family/use-cases/get-stats.use-case'

export const getFamiliesStatsFetcher = async () => {
  try {
    const stats = await getFamiliesStatsUseCase()

    return stats
  } catch {
    return {
      totalFamilies: 0,
      foodFamilies: 0,
      nonFoodFamilies: 0,
      foodPercentage: 0,
      nonFoodPercentage: 0,
    }
  }
}
