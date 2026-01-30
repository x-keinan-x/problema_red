import { CenterGroupRepository } from 'database/repositories'

export const listCenterGroupsUseCase = async (params: {
  filters?: {
    isActive?: boolean[]
  }
}) => {
  const centerGroupRepository = new CenterGroupRepository()

  const centerGroups = await centerGroupRepository.list(params)

  return centerGroups
}
