import { CenterToCenterGroupRepository } from 'database/repositories'

export interface RemoveAllCentersFromGroupUseCaseParams {
  centerGroupId: string
}

export const removeAllCentersFromGroupUseCase = async (
  params: RemoveAllCentersFromGroupUseCaseParams,
) => {
  const centerToCenterGroupRepository = new CenterToCenterGroupRepository()

  await centerToCenterGroupRepository.deleteManyByCenterGroupId(params.centerGroupId)

  return true
}
