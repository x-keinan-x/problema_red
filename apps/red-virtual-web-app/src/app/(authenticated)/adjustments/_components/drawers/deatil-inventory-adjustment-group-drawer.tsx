'use client'

import { Eye, X } from 'lucide-react'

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

import { InventoryAdjustmentColumns } from '../inventory-adjustments-list.columns'
import InventoryAdjustmentListTable from '../inventory-adjustments-list.table'

interface DetailInventoryAdjustmentGroupDrawerProps {
  title: string
  data: InventoryAdjustmentColumns[]
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function DetailInventoryAdjustmentGroupDrawer({
  title,
  open,
  onOpenChange,
  data,
}: DetailInventoryAdjustmentGroupDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Eye size={20} />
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
              <H2 className="text-base">Productos a mermar</H2>
              <InventoryAdjustmentListTable data={data} />
            </div>
          </CardContent>
        </Card>
      </DrawerContent>
    </Drawer>
  )
}
