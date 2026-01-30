import { listPaginatedCarrierTripsUseCase } from 'domain-clean/carrier-trip/use-cases/list-paginated.use-case'

export const listPaginatedCarrierTripsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  carrierId?: string
  scheduledStoreEntryId?: string
  dueDate?: string
  from?: string
  until?: string
  type?: string[]
  scheduledTime?: string[]
}) => {
  try {
    const result = await listPaginatedCarrierTripsUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        carrierId: params.carrierId,
        scheduledStoreEntryId: params.scheduledStoreEntryId,
        dueDate: params.dueDate,
        from: params.from,
        until: params.until,
        type: params.type,
        scheduledTime: params.scheduledTime,
      },
      includeRelations: { carrier: true, scheduledStoreEntry: true },
    })

    return result
  } catch {
    return {
      carrierTrips: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
