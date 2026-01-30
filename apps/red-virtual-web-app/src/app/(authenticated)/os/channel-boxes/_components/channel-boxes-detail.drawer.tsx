'use client'

import { Loader2, X } from 'lucide-react'
import React from 'react'

import { Button, Drawer, DrawerClose, DrawerContent, DrawerHeader, H1 } from 'ui'

import { useGetCenterOfferBySupplyRequestIdFetcher } from '../_fetchers/get-center-offer-by-supply-request-id.fetcher'
import { OfferDisplay } from '../../admin/_components/supply-request-form/offer-display'

interface ChannelBoxesDetailDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  centerSupplyRequestId: string
  onStatusUpdate?: () => void
}

export function ChannelBoxesDetailDrawer({
  open,
  onOpenChange,
  centerSupplyRequestId,
  onStatusUpdate,
}: ChannelBoxesDetailDrawerProps) {
  const { data: centerOffer, isLoading } = useGetCenterOfferBySupplyRequestIdFetcher({
    centerSupplyRequestId
  })

  const handleStatusUpdate = () => {
    onStatusUpdate?.()
    onOpenChange(false)
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <H1 className="text-lg font-semibold">Detalle de Solicitud</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>

        {isLoading ? (
          <div className="flex h-40 items-center justify-center">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : centerOffer?.offer ? (
          <OfferDisplay
            offer={centerOffer.offer}
            onStatusUpdate={handleStatusUpdate}
            centerSupplyRequestId={centerSupplyRequestId}
          />
        ) : (
          <div className="flex h-40 items-center justify-center text-muted-foreground">
            No se encontró la oferta asociada a esta solicitud
          </div>
        )}
      </DrawerContent>
    </Drawer>
  )
}
