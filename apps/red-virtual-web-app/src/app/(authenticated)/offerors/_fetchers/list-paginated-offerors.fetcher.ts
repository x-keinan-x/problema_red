import {
  OfferorType,
  OfferorStatus,
  DistributionChannel,
  Commune,
  Region,
} from 'domain-clean/enums'
import { listPaginatedOfferorsUseCase } from 'domain-clean/offeror/use-cases/list-paginated.use-case'

export const listPaginatedOfferorsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  type?: OfferorType
  status?: OfferorStatus[]
  distributionChannels?: DistributionChannel[]
  communes?: Commune[]
  regions?: Region[]
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
}) => {
  try {
    const result = await listPaginatedOfferorsUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        type: params.type,
        status: params.status,
        distributionChannels: params.distributionChannels,
        communes: params.communes,
        regions: params.regions,
        sortBy: params.sortBy,
        sortDirection: params.sortDirection,
      },
      includeRelations: { stores: true },
    })

    return result
  } catch {
    return {
      offerors: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
