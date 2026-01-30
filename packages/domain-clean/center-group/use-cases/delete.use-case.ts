import { CenterGroupRepository, CenterToCenterGroupRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'

export interface DeleteCenterGroupUseCaseParams {
  id: string
}

export const deleteCenterGroupUseCase = async (params: DeleteCenterGroupUseCaseParams) => {
  const centerGroupRepository = new CenterGroupRepository()
  const centerToCenterGroupRepository = new CenterToCenterGroupRepository()

  await unitOfWork.startTransaction(async (tx) => {
    centerGroupRepository.setContext(tx)
    centerToCenterGroupRepository.setContext(tx)

    await centerToCenterGroupRepository.deleteManyByCenterGroupId(params.id)
    await centerGroupRepository.delete(params.id)
  })

  return true
}
