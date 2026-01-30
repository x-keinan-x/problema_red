import { listCenterGroupsUseCase } from 'domain-clean/center-group/use-cases/list.use-case'

export const listCenterGroupsFetcher = async () => {
  try {
    const result = await listCenterGroupsUseCase({
      filters: {
        isActive: [true],
      },
    })

    return result
  } catch {
    return []
  }
}
