import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

type OfferorWithCarriers = {
  id: string
  name: string
  carriers: {
    id: string
    name: string
  }[]
  stores: {
    id: string
    name: string
  }[]
}

const listOfferorsWithCarriersFetcher = async (): Promise<OfferorWithCarriers[]> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<OfferorWithCarriers[]>('offerors/with-carriers')
  
  return response
}

export const useListOfferorsWithCarriersFetcher = () => {
  const query = useQuery({
    queryKey: ['offerors-with-carriers'],
    queryFn: () => listOfferorsWithCarriersFetcher(),
  })

  return query
}
