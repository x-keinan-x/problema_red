'use client'

import { useState } from 'react'
import { CreateGroupDrawer } from 'src/app/(authenticated)/_components/groups/drawers/create-group-drawer'

import { CreateComplementaryGroupForm } from '../forms/create-complementary-group-form'
// CAMBIAR

interface CreateComplementaryGroupDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateComplementaryGroupDrawer({
  title,
  open,
  onOpenChange,
}: CreateComplementaryGroupDrawerProps) {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])

  return (
    <CreateGroupDrawer
      title={title}
      open={open}
      selectedProducts={selectedProducts}
      setSelectedProducts={setSelectedProducts}
      onOpenChange={onOpenChange}
      form={
        <CreateComplementaryGroupForm
          onOpenChange={onOpenChange}
          associatedProductIds={selectedProducts}
          formId="create-substitute-group-form"
          hideSubmit
        />
      }
    />
  )
}
