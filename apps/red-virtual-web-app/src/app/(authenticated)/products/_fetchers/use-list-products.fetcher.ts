import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { Priority, UnitOfMeasure, DistributionChannel } from 'domain-clean/enums'

export interface ListProductsFetcherParams {
  buttonPressed: boolean
}

export interface ListProductsResponse {
  id: string
  familyId: string
  name: string
  unitOfMeasure: UnitOfMeasure
  priority: Priority
  channels: DistributionChannel[]
  rationsPerThousand: number
  isUnit: boolean
  isActive: boolean
}

const getListProductsFetcher = async (): Promise<ListProductsResponse[]> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<ListProductsResponse[]>('products')

  return response
}

export const useListProductsFetcher = (params: ListProductsFetcherParams) => {
  const { buttonPressed } = params
  const query = useQuery({
    queryKey: ['list-products', buttonPressed],
    queryFn: () => getListProductsFetcher(),
    enabled: buttonPressed,
  })

  return query
}
