'use client'

import { createComplementaryGroupAction } from '../../_actions/create-complementary-group.action'
import { ComplementaryGroupForm } from './complementary-group-form'

export const CreateComplementaryGroupForm = ({
  onOpenChange,
  associatedProductIds,
  formId,
  hideSubmit,
}: {
  onOpenChange?: (open: boolean) => void
  associatedProductIds?: string[]
  formId?: string
  hideSubmit?: boolean
}) => {
  return (
    <ComplementaryGroupForm
      handleOnSubmit={createComplementaryGroupAction}
      onOpenChange={onOpenChange}
      associatedProductIds={associatedProductIds}
      formId={formId}
      hideSubmit={hideSubmit}
    />
  )
}
