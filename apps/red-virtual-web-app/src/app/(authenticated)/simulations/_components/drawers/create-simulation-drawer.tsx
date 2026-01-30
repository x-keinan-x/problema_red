'use client'

import { Plus, X } from 'lucide-react'

import { Button, Drawer, DrawerClose, DrawerContent, DrawerHeader, H1 } from 'ui'

import { CreateSimulationForm } from '../forms/create-simulation-form'

interface CreateSimulationDrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateSimulationDrawer({ open, onOpenChange }: CreateSimulationDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} />
              <H1 className="text-lg font-semibold">Crear Simulación</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <CreateSimulationForm onOpenChange={onOpenChange} />
      </DrawerContent>
    </Drawer>
  )
}
