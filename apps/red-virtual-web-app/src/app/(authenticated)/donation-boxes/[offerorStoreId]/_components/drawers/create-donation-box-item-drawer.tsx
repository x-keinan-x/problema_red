'use client'

import { Pencil, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { DonationBoxDetailsCard } from '../donation-box-details-card'
import { DonationBoxItemsDetailsCard } from '../donation-box-items-details-card'
import { DonationBoxItemFormCard } from '../forms/donation-box-item-form'

interface CreateDonationBoxItemDrawerProps {
  title: string
  offerorId: string
  donationBoxId?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateDonationBoxItemDrawer({
  title,
  offerorId,
  donationBoxId,
  open,
  onOpenChange,
}: CreateDonationBoxItemDrawerProps) {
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
        <DonationBoxDetailsCard donationBoxId={donationBoxId} />
        <DonationBoxItemFormCard offerorId={offerorId} donationBoxId={donationBoxId} />
        <DonationBoxItemsDetailsCard offerorId={offerorId} donationBoxId={donationBoxId} />
      </DrawerContent>
    </Drawer>
  )
}
