'use client'

import { Plus, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { CreateOfferorForm } from '../forms/create-offeror-form'

export interface DetailInformationRows {
  title: string
  data: string
}
interface CreateOfferorDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateOfferorDrawer({ title, open, onOpenChange }: CreateOfferorDrawerProps) {
  return (
    <Drawer
      direction="right"
      open={open}
      onOpenChange={onOpenChange}
      handleOnly
      dismissible={false}
    >
      <DrawerContent className="rounded-l-xl py-5 pl-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button
                variant="link"
                onClick={() => {
                  onOpenChange?.(false)
                }}
              >
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <div className="overflow-y-auto overflow-x-hidden pr-2">
          <CreateOfferorForm onOpenChange={onOpenChange} />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
