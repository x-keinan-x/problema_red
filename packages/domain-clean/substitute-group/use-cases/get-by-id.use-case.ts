import { SubstituteGroupRepository } from 'database/repositories'

import { SubstituteGroup } from '../substitute-group.entity'

export const getSubstituteGroupByIdUseCase = async (
  id: string,
): Promise<SubstituteGroup | null> => {
  const substituteGroupRepository = new SubstituteGroupRepository()

  return substituteGroupRepository.getById(id)
}
