import { FamilyRepository } from 'database/repositories'
import { FamilyInput } from 'database/schema'

export interface UpdateFamilyUseCaseParams extends FamilyInput {
  id: string
}

export const updateFamilyUseCase = async (params: UpdateFamilyUseCaseParams) => {
  const familyRepository = new FamilyRepository()

  const family = await familyRepository.update(params)

  return family
}
