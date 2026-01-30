import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { InternalSkuDetail } from 'domain-clean/internal-sku/internal-sku-detail.entity'

interface ListInternalSkuDetailsResponse {
  internalSkuDetails: InternalSkuDetail[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const getInternalSkuDetailsListFetcher = async (searchParams: URLSearchParams) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<ListInternalSkuDetailsResponse>(
    `internal-sku-details/list?${searchParams}`,
  )

  return data
}

export const useGetInternalSkuDetailsListFetcher = (
  searchParams: URLSearchParams,
  search?: string,
) => {
  const query = useQuery({
    queryKey: ['get-internal-sku-details', search],
    queryFn: () => getInternalSkuDetailsListFetcher(searchParams),
  })

  return query
}
