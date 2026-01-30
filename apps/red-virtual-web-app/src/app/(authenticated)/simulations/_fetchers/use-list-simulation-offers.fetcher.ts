import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { SimulationOffer } from 'domain-clean/simulation-offer/simulation-offer.entity'

export interface ListSimulationOffersParams {
  simulationId: string
}

const listSimulationOffersFetcher = async (
  params: ListSimulationOffersParams,
): Promise<SimulationOffer[]> => {
  const apiClient = new ApiClient()
  const searchParams = new URLSearchParams({
    simulationId: params.simulationId,
  })

  const data = await apiClient.get<SimulationOffer[]>(
    `simulation-offers/list?${searchParams.toString()}`,
  )

  return data
}

export const useListSimulationOffersFetcher = (params: ListSimulationOffersParams) => {
  const query = useQuery({
    queryKey: ['simulation-offers', params.simulationId],
    queryFn: () => listSimulationOffersFetcher(params),
    enabled: !!params.simulationId,
  })

  return query
}
