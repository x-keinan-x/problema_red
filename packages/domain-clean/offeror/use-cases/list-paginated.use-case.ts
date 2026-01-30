import { OfferorRepository } from 'database/repositories'
import {
  OfferorType,
  OfferorStatus,
  DistributionChannel,
  Commune,
  Region,
} from 'domain-clean/enums'

export const listPaginatedOfferorsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    type?: OfferorType
    status?: OfferorStatus[]
    distributionChannels?: DistributionChannel[]
    communes?: Commune[]
    regions?: Region[]
    sortBy?: string
    sortDirection?: 'asc' | 'desc'
  }
  includeRelations?: {
    stores?: boolean
    history?: boolean
  }
}) => {
  const offerorRepository = new OfferorRepository()
  const { offerors, totalCount } = await offerorRepository.listPaginated(params)

  return {
    offerors,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
