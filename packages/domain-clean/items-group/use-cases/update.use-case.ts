import { ItemsGroupRepository } from 'database/repositories'

import { FamilyType } from '../../enums'

export interface UpdateItemsGroupUseCaseParams {
  id: string
  name: string
  type: FamilyType
}

export const updateItemsGroupUseCase = async (params: UpdateItemsGroupUseCaseParams) => {
  const itemsGroupRepository = new ItemsGroupRepository()

  const itemsGroup = await itemsGroupRepository.update(params)

  return itemsGroup
}
