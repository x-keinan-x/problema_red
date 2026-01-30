'use client'

import { ProductWithRelations } from 'domain-clean/product/product.entity'
import { Pencil, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import {
  DescriptionOption,
  ComplementaryGroupOption,
  SubstituteGroupOption,
} from '../forms/create-product-schema'
import { EditProductForm } from '../forms/edit-product-form'

interface EditProductDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  families: { id: string; name: string; isFood: boolean }[]
  descriptionOptions: DescriptionOption[]
  complementaryGroupOptions: ComplementaryGroupOption[]
  substituteGroupOptions: SubstituteGroupOption[]
  product: ProductWithRelations
}

export function EditProductDrawer({
  title,
  open,
  onOpenChange,
  families,
  descriptionOptions,
  complementaryGroupOptions,
  substituteGroupOptions,
  product,
}: EditProductDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Pencil size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <EditProductForm
          onOpenChange={onOpenChange}
          families={families}
          descriptionOptions={descriptionOptions}
          complementaryGroupOptions={complementaryGroupOptions}
          substituteGroupOptions={substituteGroupOptions}
          product={product}
        />
      </DrawerContent>
    </Drawer>
  )
}
