import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { ComplementaryGroupSchema } from 'domain-clean/complementary-group/complementary-group.entity'
import { z } from 'zod'

const getComplementaryGroupsListFetcher = async (name?: string) => {
  const searchParams = new URLSearchParams()
  if (name) {
    searchParams.append('name', name)
  }

  const apiClient = new ApiClient()
  const data = await apiClient.get<z.infer<typeof ComplementaryGroupSchema>[]>(
    `complementary-groups/list?${searchParams}`,
  )

  return data
}

export const useGetComplementaryGroupsListFetcher = (name?: string) => {
  const query = useQuery({
    queryKey: ['get-complementary-groups', name],
    queryFn: () => getComplementaryGroupsListFetcher(name),
  })

  return query
}
