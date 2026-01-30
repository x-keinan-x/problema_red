'use client'

import { createPackagingAction } from '../../_actions/create-packaging.action'
import { PackagingForm } from './packaging-form'

interface CreatePackagingFormProps {
  internalSkuDetailId: string
  onOpenChange?: (open: boolean) => void
}

export const CreatePackagingForm = ({
  internalSkuDetailId,
  onOpenChange,
}: CreatePackagingFormProps) => {
  return (
    <PackagingForm
      handleOnSubmit={createPackagingAction}
      internalSkuDetailId={internalSkuDetailId}
      onOpenChange={onOpenChange}
    />
  )
}
