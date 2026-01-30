import { SealRepository } from 'database/repositories'

export const listPaginatedSealsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    isActive?: boolean
  }
  includeCount?: boolean
}) => {
  const sealRepository = new SealRepository()

  const { seals, totalCount } = await sealRepository.listPaginated({
    ...params,
  })

  return { seals, pagination: { currentPage: params.page, totalCount } }
}
