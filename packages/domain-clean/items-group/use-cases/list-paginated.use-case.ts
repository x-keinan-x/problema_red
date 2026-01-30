import { ItemsGroupRepository } from 'database/repositories'

import { ItemsGroupStatus } from '../../enums'

export const listPaginatedItemsGroupsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    status?: ItemsGroupStatus[]
  }
}) => {
  const itemsGroupRepository = new ItemsGroupRepository()

  const { itemsGroups, totalCount } = await itemsGroupRepository.listPaginated({
    ...params,
  })

  return { itemsGroups, pagination: { currentPage: params.page, totalCount } }
}
