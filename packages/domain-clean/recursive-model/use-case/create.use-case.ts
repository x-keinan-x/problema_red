import { RecursiveModelRepository } from 'database/repositories/recursive-model.repository'
import { RecursiveModelInput } from 'database/schema'

export const createRecursiveModelUseCase = async (data: RecursiveModelInput) => {
  const recursiveModelRepository = new RecursiveModelRepository()
  const recursiveModel = await recursiveModelRepository.create(data)

  return recursiveModel
}
