import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { CenterGroup } from 'domain-clean/center-group/center-group.entity'

const listCenterGroupsFetcher = async (): Promise<CenterGroup[]> => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<CenterGroup[]>('center-groups')

  return data
}

export const useListCenterGroupsFetcher = () => {
  const query = useQuery({
    queryKey: ['list-center-groups'],
    queryFn: () => listCenterGroupsFetcher(),
  })

  return query
}
