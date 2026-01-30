import { FamilyRepository } from 'database/repositories'

export interface GetFamilyByIdUseCaseParams {
  id: string
}

export const getFamilyByIdUseCase = async (params: GetFamilyByIdUseCaseParams) => {
  const familyRepository = new FamilyRepository()

  const family = await familyRepository.getById(params.id, { products: true })

  return family
}