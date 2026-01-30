import { SealWithRelationsData } from 'database'
import { listPaginatedSealsUseCase } from 'domain-clean/seal/use-cases/list-paginated.use-case'

export const listPaginatedSealsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  isActive?: boolean
  includeCount?: boolean
}): Promise<{
  seals: SealWithRelationsData[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const payload = {
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        isActive: params.isActive,
      },
      includeCount: params.includeCount,
    }

    const sealsResult = await listPaginatedSealsUseCase(payload)

    return sealsResult
  } catch {
    return {
      seals: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
