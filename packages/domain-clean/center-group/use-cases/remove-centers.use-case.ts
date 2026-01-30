import { CenterToCenterGroupRepository } from 'database/repositories'

export interface RemoveCentersFromGroupUseCaseParams {
  centerGroupId: string
  centerIds: string[]
}

export const removeCentersFromGroupUseCase = async (
  params: RemoveCentersFromGroupUseCaseParams,
) => {
  const centerToCenterGroupRepository = new CenterToCenterGroupRepository()

  await centerToCenterGroupRepository.deleteByCenterIds(params.centerGroupId, params.centerIds)

  return true
}
