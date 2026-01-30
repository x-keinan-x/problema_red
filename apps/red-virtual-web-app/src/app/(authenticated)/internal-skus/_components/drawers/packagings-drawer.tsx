'use client'

import { BoxIcon, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose, KeyValuePair } from 'ui'

import { InternalSkuDetailsCard } from '../internal-sku-details-card'
import { PackagingColumns } from '../packagings-list-column'
import { PackagingsTableCard } from '../packagings-table-card'

interface PackagingsDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  packagings?: PackagingColumns[]
  isPackagingsDataTableLoading: boolean
  internalSkuData?: KeyValuePair[]
  internalSkuDetailId: string
}

export function PackagingsDrawer({
  title,
  open,
  onOpenChange,
  packagings,
  isPackagingsDataTableLoading,
  internalSkuData,
  internalSkuDetailId,
}: PackagingsDrawerProps) {
  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <BoxIcon size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <InternalSkuDetailsCard internalSkuData={internalSkuData} />
        <PackagingsTableCard
          packagings={packagings ?? []}
          isLoading={isPackagingsDataTableLoading}
          internalSkuDetailId={internalSkuDetailId}
        />
      </DrawerContent>
    </Drawer>
  )
}
