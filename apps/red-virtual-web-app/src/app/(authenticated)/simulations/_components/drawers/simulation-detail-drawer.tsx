'use client'

import { X } from 'lucide-react'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  H1,
  H2,
  H3,
  P,
  Separator,
} from 'ui'

import { simulationToKeyValuePair } from '../../_utils/simulation-to-key-value-pair'
import { SimulationOffersTable } from '../simulation-offers-table'
import { SimulationsColumns } from '../simulations.columns'

interface SimulationDetailDrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  simulation: SimulationsColumns
}

export function SimulationDetailDrawer({
  open,
  onOpenChange,
  simulation,
}: SimulationDetailDrawerProps) {
  const simulationData = simulationToKeyValuePair(simulation)

  return (
    <>
      <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
          <DrawerHeader>
            <div className="flex flex-row justify-between">
              <div className="flex flex-row items-center gap-2">
                <H1 className="text-lg font-semibold">Simulación - {simulation.name}</H1>
              </div>
              <DrawerClose asChild>
                <Button variant="link">
                  <X size={20} />
                </Button>
              </DrawerClose>
            </div>
          </DrawerHeader>

          <Card>
            <CardHeader className="p-0">
              <H2 className="text-base font-semibold">Información</H2>
            </CardHeader>
            <CardContent>
              {Array.from({ length: Math.ceil(simulationData.length / 2) }).map((_, rowIndex) => {
                const firstItem = simulationData[rowIndex * 2]
                const secondItem = simulationData[rowIndex * 2 + 1]

                return (
                  <div key={rowIndex}>
                    <Separator className="w-full" orientation="horizontal" />
                    <div className="flex flex-row items-center gap-6 py-4">
                      <div className="flex flex-1 flex-row items-center gap-3">
                        <span className="w-1/3">
                          <H3 className="text-sm font-semibold text-secondary-foreground">
                            {firstItem?.label || ''}
                          </H3>
                        </span>
                        <P className="text-sm">{firstItem?.value || ''}</P>
                      </div>

                      {secondItem && (
                        <div className="flex flex-1 flex-row items-center gap-3">
                          <span className="w-1/3">
                            <H3 className="text-sm font-semibold text-secondary-foreground">
                              {secondItem.label}
                            </H3>
                          </span>
                          <P className="text-sm">{secondItem.value}</P>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-0">
              <H2 className="text-base font-semibold">Ofertas simuladas</H2>
            </CardHeader>
            <CardContent>
              <SimulationOffersTable simulationId={simulation.id} />
            </CardContent>
          </Card>
        </DrawerContent>
      </Drawer>
    </>
  )
}
