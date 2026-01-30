export interface UsersSearchParams {
  page?: string
  pageSize?: string
  searchTerm?: string
  hiddenCols?: string[]
}

export const getUsersListFilters = (searchParams: UsersSearchParams) => {
  const page = parseInt(searchParams.page ?? '1', 10)
  const pageSize = parseInt(searchParams.pageSize ?? '25', 10)

  return {
    page: page > 0 ? page : 1,
    pageSize,
    searchTerm: searchParams.searchTerm,
    hiddenCols: searchParams.hiddenCols,
  }
}
