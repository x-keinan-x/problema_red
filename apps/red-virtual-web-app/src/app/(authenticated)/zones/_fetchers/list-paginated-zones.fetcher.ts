import { listPaginatedZonesUseCase } from 'domain-clean/zone/use-cases/list-paginated.use-case'
import { Zone as ZoneEntity } from 'domain-clean/zone/zone.entity'

export const listPaginatedZonesFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
}): Promise<{
  zones: ZoneEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const zonesResult = await listPaginatedZonesUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
      },
    })

    return {
      zones: zonesResult.zones,
      pagination: zonesResult.pagination,
    }
  } catch {
    return {
      zones: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
