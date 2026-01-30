import { ComplementaryGroupRepository } from 'database/repositories'
import { ComplementaryGroupInput } from 'database/schema'

import { ComplementaryGroup } from '../complementary-group.entity'

export const createComplementaryGroupUseCase = async (
  data: ComplementaryGroupInput,
): Promise<ComplementaryGroup> => {
  const complementaryGroupRepository = new ComplementaryGroupRepository()

  return complementaryGroupRepository.create(data)
}
