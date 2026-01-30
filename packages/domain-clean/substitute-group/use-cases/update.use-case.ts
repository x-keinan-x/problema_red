import { SubstituteGroupRepository } from 'database/repositories'
import { SubstituteGroupUpdate } from 'database/schema'

import { SubstituteGroup } from '../substitute-group.entity'

export const updateSubstituteGroupUseCase = async (
  data: SubstituteGroupUpdate,
): Promise<SubstituteGroup | null> => {
  const substituteGroupRepository = new SubstituteGroupRepository()

  return substituteGroupRepository.update(data)
}
