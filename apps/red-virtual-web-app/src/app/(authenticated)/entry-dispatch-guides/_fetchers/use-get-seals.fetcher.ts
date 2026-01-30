import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { Seal } from 'domain-clean/seal/seal.entity'

const getSealsFetcher = async () => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<Seal[]>('seals/list')

  return data
}

export const useGetSealsFetcher = () => {
  const query = useQuery({
    queryKey: ['get-seals'],
    queryFn: () => getSealsFetcher(),
  })

  return query
}
