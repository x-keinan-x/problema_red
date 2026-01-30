import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { SubstituteGroupSchema } from 'domain-clean/substitute-group/substitute-group.entity'
import { z } from 'zod'

const getSubstituteGroupsListFetcher = async (name?: string) => {
  const searchParams = new URLSearchParams()
  if (name) {
    searchParams.append('name', name)
  }

  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof SubstituteGroupSchema>[]>(
    `substitute-groups/list?${searchParams}`,
  )

  return data
}

export const useGetSubstituteGroupsListFetcher = (name?: string) => {
  const query = useQuery({
    queryKey: ['get-substitute-groups', name],
    queryFn: () => getSubstituteGroupsListFetcher(name),
  })

  return query
}
