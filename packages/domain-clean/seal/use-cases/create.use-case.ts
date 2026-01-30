import { SealRepository } from 'database/repositories'
import { SealInput } from 'database/schema'

export interface CreateSealUseCaseParams
  extends Omit<
    SealInput,
    'id' | 'createdAt' | 'updatedAt' | 'isActive' | 'deletedAt' | 'deletedBy' | 'deletedReason'
  > {}

export const createSealUseCase = async (params: CreateSealUseCaseParams) => {
  const sealRepository = new SealRepository()

  const seal = await sealRepository.create(params)

  return seal
}
