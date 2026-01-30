import { ItemsGroupRepository, EntryDispatchGuideItemRepository } from 'database/repositories'

type SoftDeleteItemsGroupParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteItemsGroupUseCase = async (params: SoftDeleteItemsGroupParams) => {
  const itemsGroupRepository = new ItemsGroupRepository()
  const entryDispatchGuideItem = new EntryDispatchGuideItemRepository()

  const hasItems = await entryDispatchGuideItem.existsByItemsGroupId(params.id)

  if (hasItems) {
    throw new Error('No se puede eliminar el pallet porque está asociado a una guía de despacho')
  }

  const deleted = await itemsGroupRepository.softDelete(
    params.id,
    params.deletedBy,
    params.deletedReason,
  )

  return deleted
}
