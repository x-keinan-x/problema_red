import { ComplementaryGroupRepository } from 'database/repositories'

import { ComplementaryGroup } from '../complementary-group.entity'

export const listPaginatedComplementaryGroupsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: { name?: string }
}): Promise<{
  groups: ComplementaryGroup[]
  pagination: { currentPage: number; totalCount: number }
}> => {
  const complementaryGroupRepository = new ComplementaryGroupRepository()

  const { groups, totalCount } = await complementaryGroupRepository.listPaginated(params)

  return { groups, pagination: { currentPage: params.page, totalCount } }
}
