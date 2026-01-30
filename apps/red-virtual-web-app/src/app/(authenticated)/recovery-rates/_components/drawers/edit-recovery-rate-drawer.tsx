'use client'

import { Pencil, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { EditRecoveryRateForm } from '../forms/edit-internal-sku-recovery-rate-form'
import { RecoveryRateColumns } from '../recovery-rate-list.columns'

interface EditRecoveryRateDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultValues?: Partial<RecoveryRateColumns>
}

export function EditRecoveryRateDrawer({
  title,
  open,
  onOpenChange,
  defaultValues,
}: EditRecoveryRateDrawerProps) {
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
        <EditRecoveryRateForm onOpenChange={onOpenChange} defaultValues={defaultValues} />
      </DrawerContent>
    </Drawer>
  )
}
