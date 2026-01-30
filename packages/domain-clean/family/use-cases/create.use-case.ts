import { FamilyRepository } from 'database/repositories'
import { FamilyInput } from 'database/schema'

export interface CreateFamilyUseCaseParams extends Omit<FamilyInput, 'id' | 'createdAt' | 'updatedAt' | 'isActive' | 'deletedAt' | 'deletedBy' | 'deletedReason'> {}

export const createFamilyUseCase = async (params: CreateFamilyUseCaseParams) => {
  const familyRepository = new FamilyRepository()

  const family = await familyRepository.create(params)

  return family
}