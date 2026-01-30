import { listPaginatedCentersUseCase } from 'domain-clean/center/use-cases/list-paginated.use-case'
import {
  CenterStatus,
  Priority,
  Commune,
  Region,
  DistributionChannel,
  Weekday,
} from 'domain-clean/enums'

export interface ListPaginatedCentersFetcherParams {
  page: number
  pageSize: number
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
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
}

export const listPaginatedCentersFetcher = async (params: ListPaginatedCentersFetcherParams) => {
  try {
    const { page, pageSize, ...filters } = params
    const result = await listPaginatedCentersUseCase({
      page,
      pageSize,
      filters,
      includeRelations: {
        centerContacts: true,
        socialOrganization: true,
        centerConfiguration: true,
      },
    })

    return result
  } catch {
    return {
      centers: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
