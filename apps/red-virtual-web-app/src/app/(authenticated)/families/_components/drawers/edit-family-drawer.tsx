'use client'

import { FamilyWithRelations } from 'domain-clean/family/family.entity'
import { Pencil, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { EditFamilyForm } from '../forms/edit-family-form'

interface EditFamilyDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  family: FamilyWithRelations
}

export function EditFamilyDrawer({ 
  title, 
  open, 
  onOpenChange, 
  family
}: EditFamilyDrawerProps) {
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
        <EditFamilyForm 
          onOpenChange={onOpenChange}
          family={family}
        />
      </DrawerContent>
    </Drawer>
  )
}
