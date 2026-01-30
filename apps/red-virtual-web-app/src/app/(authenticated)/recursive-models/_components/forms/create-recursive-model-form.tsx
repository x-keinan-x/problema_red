'use client'

import { createRecursiveModelAction } from '../../_actions/create-recursive-model.action'
import { RecursiveModelForm } from './recursive-model-form'

export const CreateRecursiveModelForm = ({
  onOpenChange,
}: {
  onOpenChange?: (open: boolean) => void
}) => {
  return (
    <RecursiveModelForm handleOnSubmit={createRecursiveModelAction} onOpenChange={onOpenChange} />
  )
}
