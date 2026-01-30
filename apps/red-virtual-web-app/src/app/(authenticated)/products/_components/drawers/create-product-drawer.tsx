'use client'

import { Plus, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { CreateProductForm } from '../forms/create-product-form'
import {
  DescriptionOption,
  ComplementaryGroupOption,
  SubstituteGroupOption,
} from '../forms/create-product-schema'

interface CreateProductDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  families: { id: string; name: string; isFood: boolean }[]
  descriptionOptions: DescriptionOption[]
  complementaryGroupOptions: ComplementaryGroupOption[]
  substituteGroupOptions: SubstituteGroupOption[]
}

export function CreateProductDrawer({
  title,
  open,
  onOpenChange,
  families,
  descriptionOptions,
  complementaryGroupOptions,
  substituteGroupOptions,
}: CreateProductDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <CreateProductForm
          onOpenChange={onOpenChange}
          families={families}
          descriptionOptions={descriptionOptions}
          complementaryGroupOptions={complementaryGroupOptions}
          substituteGroupOptions={substituteGroupOptions}
        />
      </DrawerContent>
    </Drawer>
  )
}
