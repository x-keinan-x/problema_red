'use client'

import { Plus, ScissorsLineDashed, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { AddAdjustmentItemForm } from './forms/add-adjustment-item-form'
import { AddAdjustmentItemFormSchema } from './forms/add-adjustment-item-form-schema'

interface AddItemToGroupDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  handleSetPreValidationRows?: (depleteInfo: AddAdjustmentItemFormSchema) => void
  isNegativeAdjustment?: boolean
}

export function AddItemToGroupDrawer({
  title,
  open,
  onOpenChange,
  handleSetPreValidationRows,
  isNegativeAdjustment = true,
}: AddItemToGroupDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              {isNegativeAdjustment ? <ScissorsLineDashed size={20} /> : <Plus size={20} />}
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <AddAdjustmentItemForm
          onChange={onOpenChange}
          handleSetPreValidationRows={handleSetPreValidationRows}
          isNegativeAdjustment={isNegativeAdjustment}
        />
      </DrawerContent>
    </Drawer>
  )
}
