import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { Offeror } from 'domain-clean/offeror/offeror.entity'

interface ListOfferorsResponse {
  offerors: Offeror[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}
const getOfferorsListFetcher = async (search: string) => {
  const searchParams = new URLSearchParams({
    search,
  })

  const apiClient = new ApiClient()
  const data = await apiClient.get<ListOfferorsResponse>(`offerors/list?${searchParams}`)

  return data
}

export const useGetOfferorsListFetcher = (search?: string) => {
  const query = useQuery({
    queryKey: ['get-offerors-list', search],
    queryFn: () => getOfferorsListFetcher(search!),
  })

  return query
}
