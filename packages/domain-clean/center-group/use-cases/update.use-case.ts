import { CenterGroupRepository } from 'database/repositories'

import { DistributionChannel } from '../../enums'

export interface UpdateCenterGroupUseCaseParams {
  id: string
  name: string
  distributionChannel: DistributionChannel
  isActive: boolean
}

export const updateCenterGroupUseCase = async (params: UpdateCenterGroupUseCaseParams) => {
  const centerGroupRepository = new CenterGroupRepository()

  const centerGroup = await centerGroupRepository.update(params.id, {
    name: params.name,
    distributionChannel: params.distributionChannel,
    isActive: params.isActive,
  })

  return centerGroup
}
