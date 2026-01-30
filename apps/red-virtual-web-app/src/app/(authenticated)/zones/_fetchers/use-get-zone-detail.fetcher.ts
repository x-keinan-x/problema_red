import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { Zone } from 'domain-clean/zone/zone.entity'

const getZoneDetailFetcher = async (zoneId: string): Promise<Zone> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<Zone>(`zones/${zoneId}`)

  return response
}

export const useGetZoneDetailFetcher = (zoneId?: string) => {
  const query = useQuery({
    queryKey: ['zone-detail', zoneId],
    queryFn: () => getZoneDetailFetcher(zoneId!),
    enabled: !!zoneId,
  })

  return query
}
