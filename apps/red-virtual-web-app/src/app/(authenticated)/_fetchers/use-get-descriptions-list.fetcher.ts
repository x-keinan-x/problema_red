import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { DescriptionSchema } from 'domain-clean/description/description.entity'
import { z } from 'zod'

const getDescriptionsListFetcher = async () => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof DescriptionSchema>[]>('descriptions/list')

  return data
}

export const useGetDescriptionsListFetcher = () => {
  const query = useQuery({
    queryKey: ['get-descriptions'],
    queryFn: () => getDescriptionsListFetcher(),
  })

  return query
}
