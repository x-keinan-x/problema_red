'use client'

import { Info, X } from 'lucide-react'

import { Drawer, DrawerContent, DrawerHeader, H1, DrawerClose, Button, InfoDisplay } from 'ui'

import { useGetProductDetailFetcher } from '../../_fetchers/get-product-detail.fetcher'
import { mapProductToInfoItems } from '../../_utils/product-info-mapper'

interface ProductInfoDrawerProps {
  title: string
  open: boolean
  onOpenChange: (open: boolean) => void
  productId: string | null
}

export const ProductInfoDrawer = ({ title, open, onOpenChange, productId }: ProductInfoDrawerProps) => {
  const { data: product, isLoading } = useGetProductDetailFetcher({
    productId: productId || '',
  })

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex h-32 items-center justify-center">
          <div className="size-8 animate-spin rounded-full border-b-2 border-gray-900"></div>
        </div>
      )
    }

    if (!product) {
      return <div className="text-center text-gray-500">Producto no encontrado</div>
    }

    return (
      <div className="space-y-6">
        <div className="rounded-lg border bg-white p-4">
          <h3 className="mb-4 font-medium">Información</h3>
          <InfoDisplay items={mapProductToInfoItems(product)} />
        </div>
      </div>
    )
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Info size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        {renderContent()}
      </DrawerContent>
    </Drawer>
  )
}
