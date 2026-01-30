'use client'

import type { FamilyType } from 'domain-clean/enums'
import { Plus, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { EditItemsGroupFormCard } from '../forms/edit-items-group-form'

export interface ItemsGroupEditValues {
  id?: string
  name: string
  type: FamilyType
}

interface EditItemsGroupDrawerProps {
  id: string
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultValues?: ItemsGroupEditValues
}

export function EditItemsGroupDrawer({
  id,
  title,
  open,
  onOpenChange,
  defaultValues,
}: EditItemsGroupDrawerProps) {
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
        <EditItemsGroupFormCard id={id} onOpenChange={onOpenChange} defaultValues={defaultValues} />
      </DrawerContent>
    </Drawer>
  )
}
