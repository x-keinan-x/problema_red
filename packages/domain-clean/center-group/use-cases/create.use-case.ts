import { CenterGroupRepository } from 'database/repositories'

import { DistributionChannel } from '../../enums'

export interface CreateCenterGroupUseCaseParams {
  name: string
  distributionChannel: DistributionChannel
}

export const createCenterGroupUseCase = async (params: CreateCenterGroupUseCaseParams) => {
  const centerGroupRepository = new CenterGroupRepository()

  const centerGroup = await centerGroupRepository.create(params)

  return centerGroup
}
