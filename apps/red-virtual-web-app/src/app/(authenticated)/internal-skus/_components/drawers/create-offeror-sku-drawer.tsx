'use client'

import { BoxIcon, X } from 'lucide-react'
import { CreateOfferorSkuFormCard } from 'src/app/(authenticated)/internal-skus/_components/forms/create-offeror-sku-form'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

interface CreateOfferorSkuDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  offerorId?: string
  offerorCode?: string
  incomingSkuId?: string
}

export function CreateOfferorSkuDrawer({
  title,
  open,
  onOpenChange,
  offerorId,
  offerorCode,
  incomingSkuId,
}: CreateOfferorSkuDrawerProps) {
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
        <CreateOfferorSkuFormCard
          offerorId={offerorId}
          onChange={onOpenChange}
          offerorCode={offerorCode}
          incomingSkuId={incomingSkuId}
        />
      </DrawerContent>
    </Drawer>
  )
}
