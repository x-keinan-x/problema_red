'use client'

import { Plus, X } from 'lucide-react'
import { useState } from 'react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  Card,
  CardHeader,
  CardContent,
  H2,
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  Separator,
} from 'ui'

import { AvailableProductsTable } from '../available-products.table'

interface CreateGroupDrawerProps {
  title: string
  open?: boolean
  form: React.ReactNode
  selectedProducts: string[]
  setSelectedProducts: (ids: string[]) => void
  onOpenChange?: (open: boolean) => void
}

export function CreateGroupDrawer({
  title,
  open,
  form,
  onOpenChange,
  selectedProducts,
  setSelectedProducts,
}: CreateGroupDrawerProps) {
  const [availableOpen, setAvailableOpen] = useState(true)

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} className="text-primary" />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <div className="space-y-6">
          {form}

          <Card className="rounded-lg border bg-white">
            <Collapsible open={availableOpen} onOpenChange={setAvailableOpen}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer px-1 py-3">
                  <div className="flex items-center justify-between">
                    <H2 className="text-base font-semibold">Asociar productos</H2>
                  </div>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="pt-0">
                  <Separator className="mb-4" />
                  <AvailableProductsTable
                    selectedProducts={selectedProducts}
                    onSelectionChange={setSelectedProducts}
                  />
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
          <div className="flex justify-end">
            <Button
              form="create-substitute-group-form"
              type="submit"
              variant="primary"
              className="px-8"
            >
              Crear
            </Button>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
