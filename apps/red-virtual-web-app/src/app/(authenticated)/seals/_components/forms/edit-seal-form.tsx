'use client'

import { updateSealAction } from '../../_actions/update-seal.action'
import { SealEditValues } from '../seal-list.table'
import { SealForm } from './seal-form'

interface EditSealFormProps {
  onOpenChange?: (open: boolean) => void
  sealDefaultValues?: SealEditValues
}

export const EditSealForm = ({ onOpenChange, sealDefaultValues }: EditSealFormProps) => {
  return (
    <SealForm
      handleOnSubmit={updateSealAction}
      onOpenChange={onOpenChange}
      isEdit={true}
      defaultValues={sealDefaultValues}
    />
  )
}
