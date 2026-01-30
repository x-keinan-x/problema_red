import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { OfferorStoreSchema } from 'domain-clean/offeror-store/offeror-store.entity'
import { z } from 'zod'

const getOfferorStoresDetailFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof OfferorStoreSchema>>(`stores/${id}`)

  return data
}

export const useOfferorStoresDetailFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-offeror-store-detail', id],
    queryFn: () => getOfferorStoresDetailFetcher(id!),
    enabled: !!id,
  })

  return query
}
