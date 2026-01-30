import { OfferorStoreRepository } from 'database'

import { Commune, OfferorStoreStatus, Region } from '../../enums'

export const listPaginatedOfferorStoresUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    offerorId?: string
    status?: OfferorStoreStatus[]
    communes?: Commune[]
    regions?: Region[]
    offerorsList?: string[]
  }
  includeRelations?: {
    offeror?: boolean
  }
}) => {
  const offerorStoreRepository = new OfferorStoreRepository()

  const { offerorStores, totalCount } = await offerorStoreRepository.listPaginated(params)

  return {
    offerorStores,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
