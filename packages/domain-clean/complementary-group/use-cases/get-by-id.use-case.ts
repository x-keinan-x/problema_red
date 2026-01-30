import { ComplementaryGroupRepository } from 'database/repositories'

import { ComplementaryGroup } from '../complementary-group.entity'

export const getComplementaryGroupByIdUseCase = async (
  id: string,
): Promise<ComplementaryGroup | null> => {
  const complementaryGroupRepository = new ComplementaryGroupRepository()

  return complementaryGroupRepository.getById(id)
}
