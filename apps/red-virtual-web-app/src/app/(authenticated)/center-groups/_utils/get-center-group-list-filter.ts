import { DistributionChannel } from 'domain-clean/enums'

export interface CenterGroupSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  distributionChannels?: string
  isActive?: string
}

export const getCenterGroupListFilters = (searchParams: CenterGroupSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page >= 0 ? page : 1,
      pageSize,
    },
    filters: {
      search: searchParams.searchTerm,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      distributionChannels: searchParams.distributionChannels
        ? (searchParams.distributionChannels.split(',') as DistributionChannel[])
        : undefined,
      isActive: searchParams.isActive
        ? searchParams.isActive.split(',').map((val) => val === 'true')
        : undefined,
    },
  }
}
