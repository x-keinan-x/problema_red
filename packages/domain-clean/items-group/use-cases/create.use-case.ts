import { ItemsGroupRepository } from 'database/repositories'

import { FamilyType, ItemsGroupStatus } from '../../enums'
import { getCurrentUserUseCase } from '../../user/use-cases'

export interface CreateItemsGroupUseCaseParams {
  name: string
  type: FamilyType
}

export const createItemsGroupUseCase = async (params: CreateItemsGroupUseCaseParams) => {
  const currentUser = await getCurrentUserUseCase()
  const itemsGroupRepository = new ItemsGroupRepository()

  const itemsGroup = await itemsGroupRepository.create({
    ...params,
    status: ItemsGroupStatus.CREATED,
    createdBy: currentUser.id,
  })

  return itemsGroup
}
