import { listPaginatedCenterGroupsUseCase } from 'domain-clean/center-group/use-cases/list-paginated.use-case'
import { DistributionChannel } from 'domain-clean/enums'

export interface ListPaginatedCenterGroupsFetcherParams {
  page: number
  pageSize: number
  search?: string
  distributionChannels?: DistributionChannel[]
  isActive?: boolean[]
}

export const listPaginatedCenterGroupsFetcher = async (
  params: ListPaginatedCenterGroupsFetcherParams,
) => {
  try {
    const { page, pageSize, ...filters } = params
    const result = await listPaginatedCenterGroupsUseCase({
      page,
      pageSize,
      filters,
    })

    return result
  } catch {
    return {
      centerGroups: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
