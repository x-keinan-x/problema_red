'use client'

import { BoxIcon, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { CreateInternalSkuFormCard } from '../forms/create-internal-sku-form'

interface CreateInternalSkuDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: React.Dispatch<React.SetStateAction<boolean>>
}

export function CreateInternalSkuDrawer({
  title,
  open,
  onOpenChange,
}: CreateInternalSkuDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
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
        <CreateInternalSkuFormCard onOpenChange={onOpenChange} />
      </DrawerContent>
    </Drawer>
  )
}
