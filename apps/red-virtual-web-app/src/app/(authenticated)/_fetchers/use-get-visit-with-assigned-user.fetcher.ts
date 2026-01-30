import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { SupervisionVisitSchema } from 'domain-clean/supervision/supervision-visit.entity'
import { z } from 'zod'

const getVisitWithAssignedUserFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof SupervisionVisitSchema>>(
    `supervisions/visits/${id}/assigned-user`,
  )

  return data
}

export const useGetVisitWithAssignedUser = (id: string) => {
  const query = useQuery({
    queryKey: ['get-visit-with-assigned-user', id],
    queryFn: () => getVisitWithAssignedUserFetcher(id!),
    enabled: !!id,
  })

  return query
}
