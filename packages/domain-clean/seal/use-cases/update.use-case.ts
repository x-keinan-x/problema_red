import { SealRepository } from 'database/repositories'
import { SealUpdate } from 'database/schema'

export interface UpdateSealUseCaseParams extends SealUpdate {
  id: string
}

export const updateSealUseCase = async (params: UpdateSealUseCaseParams) => {
  const sealRepository = new SealRepository()

  const seal = await sealRepository.update(params)

  return seal
}
