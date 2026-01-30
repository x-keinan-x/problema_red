import { ComplementaryGroup as ComplementaryGroupEntity } from 'domain-clean/complementary-group/complementary-group.entity'
import { listPaginatedComplementaryGroupsUseCase } from 'domain-clean/complementary-group/use-cases/list-paginated.use-case'

export const listPaginatedComplementaryGroupsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  isActive?: boolean
}): Promise<{
  complementaryGroups: ComplementaryGroupEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const complementaryGroupsResult = await listPaginatedComplementaryGroupsUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        name: params.search,
      },
    })

    return {
      complementaryGroups: complementaryGroupsResult.groups,
      pagination: complementaryGroupsResult.pagination,
    }
  } catch {
    return {
      complementaryGroups: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
