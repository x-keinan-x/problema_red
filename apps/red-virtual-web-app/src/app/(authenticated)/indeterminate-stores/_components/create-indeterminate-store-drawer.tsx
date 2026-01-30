'use client'

import { Plus, X } from 'lucide-react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  Card,
  CardContent,
  H2,
} from 'ui'

import { CreateOfferorStoreSchema } from '../../offerors/_components/forms/create-offeror-store-schema'
import { CreateIndeterminateStoreForm } from './forms/create-indeterminate-store-form'

interface CreateIndeterminateStoreDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  offerorStoreId: string
  offerorId: string
  defaultValues?: Partial<CreateOfferorStoreSchema>
}

export function CreateIndeterminateStoreDrawer({
  title,
  open,
  onOpenChange,
  offerorStoreId,
  offerorId,
  defaultValues,
}: CreateIndeterminateStoreDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Plus size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <H2 className="text-base font-semibold">Crear Local</H2>
              </div>
              <CreateIndeterminateStoreForm
                offerorStoreId={offerorStoreId}
                offerorId={offerorId}
                defaultValues={defaultValues}
              />
            </div>
          </CardContent>
        </Card>
      </DrawerContent>
    </Drawer>
  )
}
