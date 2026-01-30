'use client'

import { createItemsGroupAction } from '../../_actions/create-items-group.action'
import { ItemsGroupForm } from './items-group-form'

export const CreateItemsGroupFormCard = ({ onChange }: { onChange?: (open: boolean) => void }) => {
  return <ItemsGroupForm onChange={onChange} handleOnSubmit={createItemsGroupAction} />
}
