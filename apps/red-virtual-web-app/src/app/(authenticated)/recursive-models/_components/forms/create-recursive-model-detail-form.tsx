'use client'

import { createRecursiveModelDetailAction } from '../../_actions/create-recursive-model-detail.action'
import { RecursiveModelDetailForm } from './recursive-model-detail-form'

export const CreateRecursiveModelDetailForm = ({
  recursiveModelId,
  onOpenChange,
}: {
  recursiveModelId?: string
  onOpenChange?: (open: boolean) => void
  setShowDetailsForm?: (bool: boolean) => void
}) => {
  return (
    <RecursiveModelDetailForm
      recursiveModelId={recursiveModelId}
      handleOnSubmit={createRecursiveModelDetailAction}
      onOpenChange={onOpenChange}
    />
  )
}
