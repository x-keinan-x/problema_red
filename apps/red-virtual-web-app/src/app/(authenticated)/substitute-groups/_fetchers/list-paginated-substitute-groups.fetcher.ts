import { SubstituteGroup as SubstituteGroupEntity } from 'domain-clean/substitute-group/substitute-group.entity'
import { listPaginatedSubstituteGroupsUseCase } from 'domain-clean/substitute-group/use-cases/list-paginated.use-case'

export const listPaginatedSubstituteGroupsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  isActive?: boolean
}): Promise<{
  substituteGroups: SubstituteGroupEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const substituteGroupsResult = await listPaginatedSubstituteGroupsUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        name: params.search,
      },
    })

    return {
      substituteGroups: substituteGroupsResult.groups,
      pagination: substituteGroupsResult.pagination,
    }
  } catch {
    return {
      substituteGroups: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
