import { SubstituteGroupRepository } from 'database/repositories'

export const listSubstituteGroupsUseCase = async (params: { filters?: { name?: string } }) => {
  const substituteGroupRepository = new SubstituteGroupRepository()

  const substituteGroups = await substituteGroupRepository.list(params)

  return substituteGroups
}
