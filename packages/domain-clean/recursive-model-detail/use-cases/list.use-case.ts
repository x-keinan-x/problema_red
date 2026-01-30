import { RecursiveModelDetailRepository } from 'database/repositories/recursive-model-detail.repository'

export interface ListRecursiveModelDetailsUseCaseParams {
  filters?: {
    recursiveModelId?: string
  }
}

export const listRecursiveModelDetailsUseCase = async (
  params: ListRecursiveModelDetailsUseCaseParams,
) => {
  const recursiveModelDetailRepository = new RecursiveModelDetailRepository()

  const recursiveModelDetails = await recursiveModelDetailRepository.list({
    filters: params.filters,
  })

  return {
    recursiveModelDetails,
  }
}
