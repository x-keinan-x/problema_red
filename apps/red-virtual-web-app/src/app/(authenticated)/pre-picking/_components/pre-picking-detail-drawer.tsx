'use client'

import { X } from 'lucide-react'

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerClose,
  Button,
  H1,
} from 'ui'

import { skusDataToColumns } from '../_utils/get-skus-columns'
import { useWarehouseLocationDetailFetcher } from '../../warehouse-locations/_fetchers/get-warehouse-location-detail.fetcher'
import { SkusListTable } from './skus-list.table'

interface PrePickingDetailDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  locationId?: string
  locationName?: string
  withdrawalDate?: string
}

export function PrePickingDetailDrawer({
  open,
  onOpenChange,
  locationId,
  locationName,
  withdrawalDate,
}: PrePickingDetailDrawerProps) {
  const { data: locationDetail, isLoading } = useWarehouseLocationDetailFetcher(locationId, withdrawalDate)

  const skusData = skusDataToColumns(locationDetail)

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="flex h-screen gap-4 rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <H1 className="text-lg font-semibold">SKUs - {locationName}</H1>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto">
          <SkusListTable data={skusData} loading={isLoading} />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
