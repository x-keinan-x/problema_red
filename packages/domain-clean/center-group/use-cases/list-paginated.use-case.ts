import { CenterGroupRepository } from 'database/repositories'

import { DistributionChannel } from '../../enums'

export const listPaginatedCenterGroupsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    distributionChannels?: DistributionChannel[]
    isActive?: boolean[]
  }
}) => {
  const centerGroupRepository = new CenterGroupRepository()

  const { centerGroups, totalCount } = await centerGroupRepository.listPaginated(params)

  return {
    centerGroups,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
