import { ComplementaryGroupRepository } from 'database/repositories'
import { ComplementaryGroupUpdate } from 'database/schema'

import { ComplementaryGroup } from '../complementary-group.entity'

export const updateComplementaryGroupUseCase = async (
  data: ComplementaryGroupUpdate,
): Promise<ComplementaryGroup | null> => {
  const complementaryGroupRepository = new ComplementaryGroupRepository()

  return complementaryGroupRepository.update(data)
}
