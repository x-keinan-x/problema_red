import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { RecursiveModelDetailPlain } from 'domain-clean/recursive-model-detail/recursive-model-detail.entity'

const listRecursiveModelDetails = async (id: string) => {
  const searchParams = new URLSearchParams({
    recursiveModelId: id,
  })

  const apiClient = new ApiClient()
  const data = await apiClient.get<RecursiveModelDetailPlain[]>(
    `recursive-model-details/list?${searchParams}`,
  )

  return data
}

export const useListRecursiveModelDetailsFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['list-recursive-model-detail', id],
    queryFn: () => listRecursiveModelDetails(id!),
    enabled: !!id,
  })

  return query
}
