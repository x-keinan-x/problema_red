import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { Packaging } from 'domain-clean/packaging/packaging.entity'

const getPackagingFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<Packaging>(`packagings/${id}`)

  return data
}

export const useGetPackagingFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-packaging', id],
    queryFn: () => getPackagingFetcher(id!),
    enabled: !!id,
  })

  return query
}
