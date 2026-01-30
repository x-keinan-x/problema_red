export interface DonationBoxSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
}

export const getDonationBoxListFilters = (searchParams: DonationBoxSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '10', 10)

  return {
    paginationData: {
      page: page > 0 ? page : 1,
      pageSize,
    },
    filters: {
      searchTerm: searchParams.searchTerm,
    },
  }
}
