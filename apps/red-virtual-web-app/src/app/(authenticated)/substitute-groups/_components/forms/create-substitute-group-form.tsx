'use client'

import { createSubstituteGroupAction } from '../../_actions/create-substitute-group.action'
import { SubstituteGroupForm } from './substitute-group-form'

export const CreateSubstituteGroupForm = ({ 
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
    <SubstituteGroupForm 
      handleOnSubmit={createSubstituteGroupAction} 
      onOpenChange={onOpenChange}
      associatedProductIds={associatedProductIds}
      formId={formId}
      hideSubmit={hideSubmit}
    />
  )
}
