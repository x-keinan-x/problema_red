'use client'

import { Pencil, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { EditZoneForm } from '../forms/edit-zone-form'
import { ZoneFormSchema } from '../forms/zone-form-schema'

interface EditZoneDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  zoneId?: string
  defaultValues?: Partial<ZoneFormSchema> & { id?: string }
}

export function EditZoneDrawer({
  title,
  open,
  onOpenChange,
  zoneId,
  defaultValues,
}: EditZoneDrawerProps) {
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
        <EditZoneForm onOpenChange={onOpenChange} id={zoneId} defaultValues={defaultValues} />
      </DrawerContent>
    </Drawer>
  )
}
