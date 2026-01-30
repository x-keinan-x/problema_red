import { CenterRepository } from 'database/repositories'

import { CenterStatus, Priority, Commune, Region, DistributionChannel, Weekday } from '../../enums'

export const listPaginatedCentersUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    socialOrganizationId?: string
    status?: CenterStatus[]
    priority?: Priority[]
    acceptsSeals?: boolean
    appliesOverstock?: boolean
    pickedUpDays?: Weekday[]
    communes?: Commune[]
    regions?: Region[]
    channels?: DistributionChannel[]
    pendingModifications?: boolean
    excludeCenterGroupId?: string
    sortBy?: string
    sortDirection?: 'asc' | 'desc'
  }
  includeRelations?: {
    socialOrganization?: boolean
    centerContacts?: boolean
    centerConfiguration?: boolean
  }
}) => {
  const centerRepository = new CenterRepository()

  const { centers, totalCount } = await centerRepository.listPaginated(params)

  return {
    centers,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
