import { SubstituteGroupRepository } from 'database/repositories'

import { SubstituteGroup } from '../substitute-group.entity'

export const listPaginatedSubstituteGroupsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: { name?: string }
}): Promise<{
  groups: SubstituteGroup[]
  pagination: { currentPage: number; totalCount: number }
}> => {
  const substituteGroupRepository = new SubstituteGroupRepository()

  const { groups, totalCount } = await substituteGroupRepository.listPaginated(params)

  return { groups, pagination: { currentPage: params.page, totalCount } }
}
