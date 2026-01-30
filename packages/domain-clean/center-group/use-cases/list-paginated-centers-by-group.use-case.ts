import { CenterGroupRepository } from 'database/repositories'
import { CenterStatus, Priority, Weekday, Region, Commune } from 'domain-clean/enums'

export const listPaginatedCentersByGroupUseCase = async (params: {
  centerGroupId: string
  page: number
  pageSize: number
  search?: string
  status?: CenterStatus[]
  priority?: Priority[]
  pickedUpDays?: Weekday[]
  regions?: Region[]
  communes?: Commune[]
}) => {
  const centerGroupRepository = new CenterGroupRepository()
  const { centers, totalCount } = await centerGroupRepository.listPaginatedCentersByGroup(params)

  return {
    centers,
    pagination: {
      currentPage: params.page,
      totalCount,
      pageSize: params.pageSize,
    },
  }
}
