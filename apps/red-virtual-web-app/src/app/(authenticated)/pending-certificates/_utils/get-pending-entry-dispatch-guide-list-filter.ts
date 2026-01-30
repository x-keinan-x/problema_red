import { DistributionChannel } from 'domain-clean/enums'

export interface PendingEntryDispatchGuideSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  channels?: string
  offerors?: string
}

export const getPendingEntryDispatchGuideListFilters = (searchParams: PendingEntryDispatchGuideSearchParams) => {
  const page = Number(searchParams.page) || 1
  const pageSize = Number(searchParams.pageSize) || 10
  const searchTerm = searchParams.searchTerm

  return {
    paginationData: {
      page,
      pageSize,
    },
    filters: {
      searchTerm,
      channels: searchParams.channels ? searchParams.channels.split(',') as DistributionChannel[] : undefined,
      offerors: searchParams.offerors ? searchParams.offerors.split(',') as string[] : undefined,
    },
  }
}