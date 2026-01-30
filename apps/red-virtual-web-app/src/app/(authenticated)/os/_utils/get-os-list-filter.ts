import {
  Commune,
  Region,
  SocialOrganizationStatus,
  SocialOrganizationType,
} from 'domain-clean/enums'

export interface OSSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  status?: string
  descriptionId?: string
  type?: string
  commune?: string
  region?: string
  from?: string
  until?: string
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
}

export const getOSListFilters = (searchParams: OSSearchParams) => {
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
      status: searchParams.status
        ? (searchParams.status.split(',') as SocialOrganizationStatus[])
        : undefined,
      descriptionIds: searchParams.descriptionId
        ? searchParams.descriptionId.split(',')
        : undefined,
      types: searchParams.type
        ? (searchParams.type.split(',') as SocialOrganizationType[])
        : undefined,
      communes: searchParams.commune ? (searchParams.commune.split(',') as Commune[]) : undefined,
      regions: searchParams.region ? (searchParams.region.split(',') as Region[]) : undefined,
      from: searchParams.from,
      until: searchParams.until,
      sortBy: searchParams.sortBy,
      sortDirection: searchParams.sortDirection,
    },
  }
}
