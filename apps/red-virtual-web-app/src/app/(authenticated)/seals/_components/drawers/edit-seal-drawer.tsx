'use client'

import { Pencil, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { EditSealForm } from '../forms/edit-seal-form'
import { SealEditValues } from '../seal-list.table'

interface EditSealDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  sealDefaultValues?: SealEditValues
}

export function EditSealDrawer({
  title,
  open,
  onOpenChange,
  sealDefaultValues,
}: EditSealDrawerProps) {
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
        <EditSealForm onOpenChange={onOpenChange} sealDefaultValues={sealDefaultValues} />
      </DrawerContent>
    </Drawer>
  )
}
