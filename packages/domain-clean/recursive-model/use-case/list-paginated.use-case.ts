import { RecursiveModelRepository } from 'database/repositories/recursive-model.repository'

export interface ListPaginatedRecursiveModelsUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}

export const listPaginatedRecursiveModelsUseCase = async (
  params: ListPaginatedRecursiveModelsUseCaseParams,
) => {
  const recursiveModelRepository = new RecursiveModelRepository()

  const { recursiveModels, totalCount } = await recursiveModelRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters: params.filters,
  })

  return {
    recursiveModels,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
