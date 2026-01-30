import { SimulationStatus, SimulationType } from 'domain-clean/enums'
import { listPaginatedSimulationsUseCase } from 'domain-clean/simulation/use-cases/list-paginated.use-case'

export interface ListPaginatedSimulationsFetcherParams {
  page: number
  pageSize: number
  search?: string
  status?: SimulationStatus[]
  type?: SimulationType[]
  from?: string
  until?: string
}

export const listPaginatedSimulationsFetcher = async (
  params: ListPaginatedSimulationsFetcherParams,
) => {
  try {
    const { page, pageSize, ...filters } = params
    const result = await listPaginatedSimulationsUseCase({
      page,
      pageSize,
      filters,
    })

    return result
  } catch {
    return {
      simulations: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
