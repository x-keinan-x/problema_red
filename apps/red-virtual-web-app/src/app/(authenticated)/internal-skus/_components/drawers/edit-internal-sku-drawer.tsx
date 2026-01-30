'use client'

import { BoxIcon, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { CreateInternalSkuSchema } from '../forms/create-internal-sku-schema'
import { EditInternalSkuFormCard } from '../forms/edit-internal-sku-form'

interface EditInternalSkuDrawerProps {
  id: string
  title: string
  isOpen?: boolean
  defaultValues?: Partial<CreateInternalSkuSchema>
  onOpenChange?: (open: boolean) => void
}

export function EditInternalSkuDrawer({
  id,
  title,
  isOpen,
  defaultValues,
  onOpenChange,
}: EditInternalSkuDrawerProps) {
  return (
    <Drawer direction="right" open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <BoxIcon size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <EditInternalSkuFormCard
          isOpen={isOpen}
          id={id}
          defaultValues={defaultValues}
          onOpenChange={onOpenChange}
        />
      </DrawerContent>
    </Drawer>
  )
}
