'use client'

import { Loader2, Plus, X } from 'lucide-react'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose } from 'ui'

import { useListOfferorsWithCarriersFetcher } from '../../_fetchers/list-offerors-with-carriers.fetcher'
import { CreateCarrierTripForm } from '../forms/create-carrier-trip-form'

interface CreateCarrierTripDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function CreateCarrierTripDrawer({ 
  title, 
  open, 
  onOpenChange
}: CreateCarrierTripDrawerProps) {
  const { data: offerorsWithCarriers, isLoading } = useListOfferorsWithCarriersFetcher()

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
        {isLoading ? (
          <div className="flex h-32 items-center justify-center">
            <Loader2 className="size-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <CreateCarrierTripForm 
            onOpenChange={onOpenChange}
            offerorsWithCarriers={offerorsWithCarriers || []}
          />
        )}
      </DrawerContent>
    </Drawer>
  )
}
