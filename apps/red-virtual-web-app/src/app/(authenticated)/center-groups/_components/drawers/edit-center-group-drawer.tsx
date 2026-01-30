'use client'

import { Pencil, X } from 'lucide-react'

import { Button, Drawer, DrawerClose, DrawerContent, DrawerHeader, H1 } from 'ui'

import { CenterGroupColumns } from '../center-group-list.columns'
import { EditCenterGroupForm } from '../forms/edit-center-group-form'

interface EditCenterGroupDrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  data?: CenterGroupColumns
}

export function EditCenterGroupDrawer({ open, onOpenChange, data }: EditCenterGroupDrawerProps) {
  if (!data) return null

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Pencil size={20} />
              <H1 className="text-lg font-semibold">Editar Agrupador de Centros</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <EditCenterGroupForm
          defaultValues={{
            id: data.id,
            name: data.name,
            distributionChannel: data.distributionChannel,
            isActive: data.isActive,
          }}
          onOpenChange={onOpenChange}
        />
      </DrawerContent>
    </Drawer>
  )
}
