'use client'

import { Loader2, Pencil, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { CreateOfferorStoreSchema } from '../forms/create-offeror-store-schema'
import { EditOfferorStoreForm } from '../forms/edit-offeror-store-form'

interface DetailInformationDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  loading?: boolean
  id: string
  onEditComplete?: () => void
  existingData?: Partial<CreateOfferorStoreSchema>
}

export function EditOfferorStoreDrawer({
  title,
  open,
  onOpenChange,
  loading,
  id,
  onEditComplete,
  existingData,
}: DetailInformationDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange} handleOnly>
      <DrawerContent className="rounded-l-xl py-5 pl-5">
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
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="overflow-y-auto overflow-x-hidden pr-2">
            <EditOfferorStoreForm
              id={id}
              existingData={existingData}
              onEditComplete={onEditComplete}
              onOpenChange={onOpenChange}
            />
          </div>
        )}
      </DrawerContent>
    </Drawer>
  )
}
