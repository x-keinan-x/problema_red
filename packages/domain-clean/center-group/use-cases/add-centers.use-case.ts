import { CenterToCenterGroupRepository } from 'database/repositories'

export interface AddCentersToGroupUseCaseParams {
  centerGroupId: string
  centerIds: string[]
}

export const addCentersToGroupUseCase = async (params: AddCentersToGroupUseCaseParams) => {
  const centerToCenterGroupRepository = new CenterToCenterGroupRepository()

  const existingRelations = await centerToCenterGroupRepository.findByCenterIdsAndGroupId(
    params.centerGroupId,
    params.centerIds,
  )

  const existingCenterIds = existingRelations.map((relation) => relation.centerId)
  const newCenterIds = params.centerIds.filter((id) => !existingCenterIds.includes(id))

  await Promise.all(
    existingCenterIds.map((centerId) =>
      centerToCenterGroupRepository.update(params.centerGroupId, centerId, {
        updatedAt: new Date().toISOString(),
      }),
    ),
  )

  if (newCenterIds.length > 0) {
    const data = newCenterIds.map((centerId) => ({
      centerGroupId: params.centerGroupId,
      centerId,
    }))

    await centerToCenterGroupRepository.createMany(data)
  }

  return true
}
