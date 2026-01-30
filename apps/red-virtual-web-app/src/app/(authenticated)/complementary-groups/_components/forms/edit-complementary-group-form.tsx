'use client'

import { updateComplementaryGroupAction } from '../../_actions/update-complementary-group.action'
import { ComplementaryGroupForm } from './complementary-group-form'

export const EditComplementaryGroupForm = ({
  onOpenChange,
  group,
}: {
  onOpenChange?: (open: boolean) => void
  group?: {
    id: string
    groupNumber: number
    name: string
  }
}) => {
  return (
    <ComplementaryGroupForm
      handleOnSubmit={updateComplementaryGroupAction}
      onOpenChange={onOpenChange}
      defaultValues={group}
      isEdit={true}
    />
  )
}
