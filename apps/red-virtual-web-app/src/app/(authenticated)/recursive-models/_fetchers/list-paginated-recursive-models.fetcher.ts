import { RecursiveModel } from 'domain-clean/recursive-model/recursive-model.entity'
import { listPaginatedRecursiveModelsUseCase } from 'domain-clean/recursive-model/use-case/list-paginated.use-case'

export const listPaginatedRecursiveModelsFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}): Promise<{
  recursiveModels: RecursiveModel[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const recursiveModelResult = await listPaginatedRecursiveModelsUseCase(params)

    return recursiveModelResult
  } catch {
    return {
      recursiveModels: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
