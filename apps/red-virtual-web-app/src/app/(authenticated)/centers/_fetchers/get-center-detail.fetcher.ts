import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { CenterWithRelations } from 'domain-clean/center/center.entity'

export interface GetCenterDetailFetcherParams {
  id: string
}

const getCenterDetailFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<CenterWithRelations>(
    `centers/${id}`,
  )

  return data
}

export const useCenterDetailFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-center-detail', id],
    queryFn: () => getCenterDetailFetcher(id ?? ''),
    enabled: !!id,
  })

  return query
}
