import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { Commune, OfferorStoreStatus, Region } from 'domain-clean/enums'
import { toSearchParams } from 'string'

export interface ListStoresFetcherParams {
  search?: string
  status?: string
  commune?: string
  region?: string
  page: number
  offerorId: string
}

export interface OfferorStore {
  id: string
  offerorId: string
  name: string
  status: OfferorStoreStatus
  internalCode: string | null
  addressStreet: string | null
  addressNumber: string | null
  addressNotes: string | null
  commune: Commune | null
  region: Region | null
  coordLat: string | null
  coordLng: string | null
  retirementSchedule: string | null
  retirementNotes: string | null
  createdAt: string
  updatedAt: string | null
  deletedAt: string | null
  deletedBy: string | null
  deletedReason: string | null
}

export interface PaginatedOfferorStoresListFetcherResponse {
  offerorStores: OfferorStore[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}

const PAGE_SIZE = 5

const getOfferorStoresListFetcher = async (
  params: ListStoresFetcherParams,
): Promise<PaginatedOfferorStoresListFetcherResponse> => {
  const apiClient = new ApiClient()
  const searchParams = toSearchParams({
    search: params.search,
    status: params.status ? (params.status.split(',') as OfferorStoreStatus[]) : undefined,
    communes: params.commune ? (params.commune.split(',') as Commune[]) : undefined,
    regions: params.region ? (params.region.split(',') as Region[]) : undefined,
    page: params.page,
    pageSize: PAGE_SIZE,
    offerorId: params.offerorId,
  })

  const data = await apiClient.get<PaginatedOfferorStoresListFetcherResponse>(
    `stores/${searchParams}`,
  )

  return data
}

export const useOfferorStoresListFetcher = (params: ListStoresFetcherParams) => {
  const { search, status, commune, region, page, offerorId } = params

  return useQuery({
    queryKey: ['list-stores', search, status, commune, region, page, offerorId],
    queryFn: () => getOfferorStoresListFetcher(params),
    enabled: !!offerorId,
  })
}
