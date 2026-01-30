import { listUsersUseCase } from 'domain-clean/user/use-cases'

interface ListUsersFetcherParams {
  page: number
  pageSize: number
  search?: string
}

export const listUsersFetcher = async (params: ListUsersFetcherParams) => {
  const response = await listUsersUseCase({
    page: params.page,
    pageSize: params.pageSize,
    filters: {
      search: params.search,
    },
  })

  return response
}
