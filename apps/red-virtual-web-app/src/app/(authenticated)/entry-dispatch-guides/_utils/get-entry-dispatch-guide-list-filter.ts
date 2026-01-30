import { EntryDispatchGuideStatus } from 'domain-clean/enums'

export interface EntryDispatchGuideSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  status?: string
  requiresOfferorCertificate?: string
  requiresReissue?: string
}

export const getEntryDispatchGuideListFilters = (searchParams: EntryDispatchGuideSearchParams) => {
  const page = Number(searchParams.page) || 1
  const pageSize = Number(searchParams.pageSize) || 10
  const searchTerm = searchParams.searchTerm
  const status = searchParams.status
    ? (searchParams.status.split(',') as EntryDispatchGuideStatus[])
    : undefined

  const requiresOfferorCertificate = searchParams.requiresOfferorCertificate
    ? searchParams.requiresOfferorCertificate === 'true'
    : undefined
  const requiresReissue = searchParams.requiresReissue
    ? searchParams.requiresReissue === 'true'
    : undefined

  return {
    paginationData: {
      page,
      pageSize,
    },
    filters: {
      searchTerm,
      status,
      requiresOfferorCertificate,
      requiresReissue,
    },
  }
}
