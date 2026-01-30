import { Commune, DistributionChannel, OfferorStatus, Region } from 'domain-clean/enums'

export interface OfferorSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  distributionChannels?: string
  status?: string
  commune?: string
  region?: string
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
}

export const getOfferorListFilters = (searchParams: OfferorSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      distributionChannels: searchParams.distributionChannels
        ? (searchParams.distributionChannels.split(',') as DistributionChannel[])
        : undefined,
      status: searchParams.status ? (searchParams.status.split(',') as OfferorStatus[]) : undefined,
      communes: searchParams.commune ? (searchParams.commune.split(',') as Commune[]) : undefined,
      regions: searchParams.region ? (searchParams.region.split(',') as Region[]) : undefined,
      sortBy: searchParams.sortBy,
      sortDirection: searchParams.sortDirection,
    },
  }
}
