import { ItemsGroupStatus } from 'domain-clean/enums'
import { ItemsGroup } from 'domain-clean/items-group/items-group.entity'
import { listPaginatedItemsGroupsUseCase } from 'domain-clean/items-group/use-cases/list-paginated.use-case'

export const listPaginatedItemsGroupsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  status?: ItemsGroupStatus[]
}): Promise<{
  itemsGroups: ItemsGroup[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const itemsGroupsResult = await listPaginatedItemsGroupsUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        status: params.status,
      },
    })

    return {
      itemsGroups: itemsGroupsResult.itemsGroups,
      pagination: itemsGroupsResult.pagination,
    }
  } catch {
    return {
      itemsGroups: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
