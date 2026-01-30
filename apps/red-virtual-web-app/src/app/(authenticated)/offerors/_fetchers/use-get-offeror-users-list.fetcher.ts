import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { UserOfferorSchema } from 'domain-clean/user-offeror/user-offeror.entity'
import { z } from 'zod'

const listOfferorUsersFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof UserOfferorSchema>[]>(`offerors/${id}/users`)

  return data
}

export const useOfferorUsersFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-offeror-users', id],
    queryFn: () => listOfferorUsersFetcher(id!),
    enabled: !!id,
  })

  return query
}
