import { RecursiveModelDetailRepository } from 'database/repositories/recursive-model-detail.repository'
import { RecursiveModelDetailInput } from 'database/schema'

export const createRecursiveModelDetailUseCase = async (data: RecursiveModelDetailInput) => {
  const recursiveModelDetailRepository = new RecursiveModelDetailRepository()
  const recursiveModelDetail = await recursiveModelDetailRepository.create(data)

  return recursiveModelDetail
}
