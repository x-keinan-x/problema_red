'use client'

import { X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { UpdateProcessingTimeFormCard } from '../forms/update-processing-time-form-card'
import { UpdateProcessingTimeFormSchema } from '../forms/update-processing-time-form-schema'

interface UpdateProcessingTimeDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  requiresSelectionItemId?: string
  defaultValues?: Partial<UpdateProcessingTimeFormSchema>
}

export function UpdateProcessingTimeDrawer({
  title,
  open,
  onOpenChange,
  requiresSelectionItemId,
  defaultValues,
}: UpdateProcessingTimeDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <H1 className="text-lg font-semibold">{title}</H1>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <UpdateProcessingTimeFormCard
          requiresSelectionItemId={requiresSelectionItemId}
          defaultValues={defaultValues}
          onOpenChange={onOpenChange}
        />
      </DrawerContent>
    </Drawer>
  )
}
