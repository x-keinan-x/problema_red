'use client'

import { updateItemsGroupAction } from '../../_actions/update-items-group.action'
import { ItemsGroupEditValues } from '../drawers/edit-items-group-drawer'
import { ItemsGroupForm } from './items-group-form'

interface EditItemsGroupFormCardProps {
  id: string
  onOpenChange?: (open: boolean) => void
  defaultValues?: ItemsGroupEditValues
}

export const EditItemsGroupFormCard = ({
  onOpenChange,
  id,
  defaultValues,
}: EditItemsGroupFormCardProps) => {
  const handleEditItemsGroup = async (data: ItemsGroupEditValues) => {
    if (!id) {
      return { success: false, message: 'ID del grupo de ítems no proporcionado' }
    }
    const result = await updateItemsGroupAction({ ...data, id })

    return result
  }

  return (
    <ItemsGroupForm
      onChange={onOpenChange}
      isEdit
      defaultValues={defaultValues}
      handleOnSubmit={handleEditItemsGroup}
    />
  )
}
