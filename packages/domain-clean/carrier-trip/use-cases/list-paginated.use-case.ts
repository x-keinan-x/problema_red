import { CarrierTripRepository } from 'database/repositories'

export const listPaginatedCarrierTripsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    carrierId?: string
    scheduledStoreEntryId?: string
    dueDate?: string
    from?: string
    until?: string
    type?: string[]
    scheduledTime?: string[]
  }
  includeRelations?: {
    carrier?: boolean
    scheduledStoreEntry?: boolean
  }
}) => {
  const carrierTripRepository = new CarrierTripRepository()
  const { carrierTrips, totalCount } = await carrierTripRepository.listPaginated(params)

  return {
    carrierTrips,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
