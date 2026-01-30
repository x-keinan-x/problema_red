import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { OfferorStoreContactSchema } from 'domain-clean/offeror-store-contact/offeror-store-contact.entity'
import { z } from 'zod'

const listOfferorStoreContactsFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof OfferorStoreContactSchema>[]>(
    `offeror-stores/${id}/contacts`,
  )

  return data
}

export const useOfferorStoreContactsFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-offeror-store-contacts', id],
    queryFn: () => listOfferorStoreContactsFetcher(id!),
    enabled: !!id,
  })

  return query
}
