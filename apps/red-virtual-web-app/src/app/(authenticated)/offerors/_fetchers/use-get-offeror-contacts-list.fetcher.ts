import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { OfferorContactSchema } from 'domain-clean/offeror-contact/offeror-contact.entity'
import { z } from 'zod'

const listOfferorContactsFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof OfferorContactSchema>[]>(
    `offerors/${id}/contacts`,
  )

  return data
}

export const useOfferorContactsFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-offeror-contacts', id],
    queryFn: () => listOfferorContactsFetcher(id!),
    enabled: !!id,
  })

  return query
}
