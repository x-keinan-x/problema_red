'use client'

import { updateSubstituteGroupAction } from '../../_actions/update-substitute-group.action'
import { SubstituteGroupForm } from './substitute-group-form'

export const EditSubstituteGroupForm = ({ 
  onOpenChange,
  group
}: { 
  onOpenChange?: (open: boolean) => void
  group?: {
    id: string
    groupNumber: number
    name: string
  }
}) => {
  return (
    <SubstituteGroupForm 
      handleOnSubmit={updateSubstituteGroupAction} 
      onOpenChange={onOpenChange}
      defaultValues={group}
      isEdit={true}
    />
  )
}
