import { SimulationRepository } from 'database/repositories'

import { SimulationStatus, SimulationType } from '../../enums'

export const listPaginatedSimulationsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    status?: SimulationStatus[]
    type?: SimulationType[]
    from?: string
    until?: string
  }
}) => {
  const simulationRepository = new SimulationRepository()

  const { simulations, totalCount } = await simulationRepository.listPaginated(params)

  return {
    simulations,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
