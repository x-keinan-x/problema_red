import { SubstituteGroupRepository } from 'database/repositories'
import { SubstituteGroupInput } from 'database/schema'

import { SubstituteGroup } from '../substitute-group.entity'

export const createSubstituteGroupUseCase = async (
  data: SubstituteGroupInput,
): Promise<SubstituteGroup> => {
  const substituteGroupRepository = new SubstituteGroupRepository()

  return substituteGroupRepository.create(data)
}
