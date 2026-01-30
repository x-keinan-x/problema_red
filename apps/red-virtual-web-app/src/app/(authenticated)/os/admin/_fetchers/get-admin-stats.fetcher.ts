import { getAdminStatsUseCase } from 'domain-clean/social-organization/use-cases/get-admin-stats.use-case'

export const getAdminStatsFetcher = async () => {
  try {
    const stats = await getAdminStatsUseCase()

    return { data: stats }
  } catch {
    return {
      data: {
        pendingRetrievalRDT: 0,
        pendingRetrievalChannel: 0,
        channelBoxes: 0,
        surveys: 0,
        rdtBoxesAvailable: 0,
      },
    }
  }
}
