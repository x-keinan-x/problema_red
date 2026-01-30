import { ComplementaryGroupRepository } from 'database/repositories'

export const listComplementaryGroupsUseCase = async (params: { filters?: { name?: string } }) => {
  const complementaryGroupRepository = new ComplementaryGroupRepository()

  const complementaryGroups = await complementaryGroupRepository.list(params)

  return complementaryGroups
}
