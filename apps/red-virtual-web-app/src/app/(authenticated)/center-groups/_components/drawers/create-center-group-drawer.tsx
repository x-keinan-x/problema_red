'use client'

import { Plus, X } from 'lucide-react'

import { Button, Drawer, DrawerClose, DrawerContent, DrawerHeader, H1 } from 'ui'

import { CreateCenterGroupForm } from '../forms/create-center-group-form'

interface CreateCenterGroupDrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateCenterGroupDrawer({ open, onOpenChange }: CreateCenterGroupDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} />
              <H1 className="text-lg font-semibold">Crear Agrupador de Centros</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <CreateCenterGroupForm onOpenChange={onOpenChange} />
      </DrawerContent>
    </Drawer>
  )
}
