'use client'

import { Home, X } from 'lucide-react'
import { useState, useEffect } from 'react'

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerClose,
  Button,
  H1,
  NavigationTab,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Card,
  H2,
} from 'ui'

import { MoveSkuForm } from './move-sku-form'
import { SkusColumns } from './skus-list.columns'
import { SkusListTable } from './skus-list.table'
import { SublocationsListTable } from './sublocations-list.table'
import { LocationsWithSublocations } from './warehouse-locations-tabs-wrapper'

interface WarehouseLocationDetailDrawerProps {
  locationsWithSublocations: LocationsWithSublocations[]
  open: boolean
  onOpenChange: (open: boolean) => void
  locationId?: string
  locationName?: string
  initialTab?: 'sublocations' | 'skus'
  onMoveSku?: (sku: SkusColumns) => void
}

export function WarehouseLocationDetailDrawer({
  open,
  onOpenChange,
  locationsWithSublocations,
  locationId,
  locationName,
  initialTab = 'sublocations',
  onMoveSku,
}: WarehouseLocationDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<string>(initialTab)
  const [showMoveForm, setShowMoveForm] = useState(false)
  const [selectedSku, setSelectedSku] = useState<SkusColumns | null>(null)
  const [accordionValue, setAccordionValue] = useState<string>('skus-list')

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab)
    }
  }, [open, initialTab])

  const handleMoveSku = (sku: SkusColumns) => {
    setSelectedSku(sku)
    setShowMoveForm(true)
    setAccordionValue('')
    onMoveSku?.(sku)
  }

  const handleCloseMoveForm = () => {
    setShowMoveForm(false)
    setSelectedSku(null)
    setAccordionValue('skus-list')
  }

  const handleMoveFormSuccess = () => {
    setShowMoveForm(false)
    setSelectedSku(null)
    setAccordionValue('skus-list')
    onOpenChange(false)
  }

  const tabs = [
    {
      value: 'sublocations',
      label: 'Sububicaciones',
      content: (
        <SublocationsListTable
          warehouseLocationId={locationId}
          onSkuCountClick={() => setActiveTab('skus')}
        />
      ),
    },
    {
      value: 'skus',
      label: 'SKUs',
      content: (
        <div className="flex flex-col gap-5">
          <Card className="gap-5 p-5">
            <Accordion
              type="single"
              collapsible
              className="w-full"
              value={accordionValue}
              onValueChange={setAccordionValue}
            >
              <AccordionItem value="skus-list">
                <AccordionTrigger className="p-0">
                  <H2 className="text-base font-semibold">Listado de Skus</H2>
                </AccordionTrigger>
                <AccordionContent className="mt-5">
                  <SkusListTable warehouseLocationId={locationId} onMoveSku={handleMoveSku} />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
          {showMoveForm && (
            <MoveSkuForm
              onOpenChange={handleCloseMoveForm}
              onSuccess={handleMoveFormSuccess}
              sku={selectedSku || undefined}
              locationName={locationName}
              locationsWithSublocations={locationsWithSublocations}
              fromLocationId={locationId}
            />
          )}
        </div>
      ),
    },
  ]

  const handleDrawerOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setShowMoveForm(false)
      setSelectedSku(null)
      setAccordionValue('skus-list')
    }
    onOpenChange(newOpen)
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={handleDrawerOpenChange}>
      <DrawerContent className="flex h-screen gap-4 rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Home size={20} />
              <H1 className="text-lg font-semibold">Ficha Bodega</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto">
          <NavigationTab tabs={tabs} value={activeTab} onValueChange={setActiveTab} />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
