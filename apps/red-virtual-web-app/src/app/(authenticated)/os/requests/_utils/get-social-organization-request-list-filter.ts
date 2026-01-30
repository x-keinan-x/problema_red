import { SocialOrganizationRequestStatus } from 'domain-clean/enums'

export interface SocialOrganizationRequestSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string
  status?: string
  tab?: string
  from?: string
  until?: string
}

export const getSocialOrganizationRequestListFilters = (
  searchParams: SocialOrganizationRequestSearchParams,
) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)
  const tab = searchParams.tab ?? 'assign'

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    tab,
    filters: {
      searchTerm: searchParams.searchTerm,
      hiddenCols: searchParams.hiddenCols ? searchParams.hiddenCols.split(',') : undefined,
      status: searchParams.status
        ? (searchParams.status.split(',') as SocialOrganizationRequestStatus[])
        : undefined,
      from: searchParams.from,
      until: searchParams.until,
    },
  }
}
