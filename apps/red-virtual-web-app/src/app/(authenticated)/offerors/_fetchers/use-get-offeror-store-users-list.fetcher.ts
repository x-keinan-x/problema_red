import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { UserOfferorStoreSchema } from 'domain-clean/user-offeror-store/user-offeror-store.entity'
import { z } from 'zod'

const listOfferorStoreUsersFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof UserOfferorStoreSchema>[]>(
    `offeror-stores/${id}/users`,
  )

  return data
}

export const useOfferorStoreUsersFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-offeror-store-users', id],
    queryFn: () => listOfferorStoreUsersFetcher(id!),
    enabled: !!id,
  })

  return query
}
