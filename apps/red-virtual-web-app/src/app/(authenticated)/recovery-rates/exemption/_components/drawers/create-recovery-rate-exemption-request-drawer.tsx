'use client'

import { Plus, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { CreateRecoveryRateExemptionRequestForm } from '../forms/create-recovery-rate-exemption-request-form'

interface CreateRecoveryRateExemptionRequestDrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateRecoveryRateExemptionRequestDrawer({
  open,
  onOpenChange,
}: CreateRecoveryRateExemptionRequestDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} />
              <H1 className="text-lg font-semibold">Crear Solicitud de Excepción de Tasa de Recuperación</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <CreateRecoveryRateExemptionRequestForm onOpenChange={onOpenChange} />
      </DrawerContent>
    </Drawer>
  )
}
