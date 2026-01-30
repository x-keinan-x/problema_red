'use client'

import { Priority } from 'domain-clean/enums'
import { X, Plus } from 'lucide-react'

import { Button, Drawer, DrawerClose, DrawerContent, DrawerHeader, H1 } from 'ui'

import { SupplyRequestForm } from './supply-request-form/supply-request-form'

interface SupplyRequestDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  centers: { id: string; name: string; priority: Priority }[]
}

export function SupplyRequestDrawer({ open, onOpenChange, centers }: SupplyRequestDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} />
              <H1 className="text-lg font-semibold">¿Qué hay para mí en Bodegas Red de Alimentos?</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <SupplyRequestForm centers={centers} onSuccess={() => onOpenChange(false)} />
      </DrawerContent>
    </Drawer>
  )
}
