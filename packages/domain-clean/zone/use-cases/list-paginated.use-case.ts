import { ZoneRepository } from 'database/repositories'

import { Zone } from '../zone.entity'

export const listPaginatedZonesUseCase = async (params: {
  page: number
  pageSize: number
  filters?: { search?: string }
}): Promise<{
  zones: Zone[]
  pagination: { currentPage: number; totalCount: number }
}> => {
  const zoneRepository = new ZoneRepository()

  const { zones, totalCount } = await zoneRepository.listPaginated(params)

  return { zones, pagination: { currentPage: params.page, totalCount } }
}
