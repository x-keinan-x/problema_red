'use client'

import { useState } from 'react'
import { CreateGroupDrawer } from 'src/app/(authenticated)/_components/groups/drawers/create-group-drawer'

import { CreateSubstituteGroupForm } from '../forms/create-substitute-group-form'

interface CreateSubstituteGroupDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateSubstituteGroupDrawer({
  title,
  open,
  onOpenChange,
}: CreateSubstituteGroupDrawerProps) {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])

  return (
    <CreateGroupDrawer
      title={title}
      open={open}
      selectedProducts={selectedProducts}
      setSelectedProducts={setSelectedProducts}
      onOpenChange={onOpenChange}
      form={
        <CreateSubstituteGroupForm
          onOpenChange={onOpenChange}
          associatedProductIds={selectedProducts}
          formId="create-substitute-group-form"
          hideSubmit
        />
      }
    />
  )
}
