'use client'

import { createFamilyAction } from '../../_actions/create-family.action'
import { FamilyForm } from './family-form'

export const CreateFamilyForm = ({ 
  onOpenChange
}: { 
  onOpenChange?: (open: boolean) => void
}) => {
  return (
    <FamilyForm 
      handleOnSubmit={createFamilyAction} 
      onOpenChange={onOpenChange}
    />
  )
}
