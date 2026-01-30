export interface CertificatesSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  from?: string
  until?: string
}

export const getCertificatesListFilters = (searchParams: CertificatesSearchParams) => {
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
      from: searchParams.from,
      until: searchParams.until,
    },
  }
}
