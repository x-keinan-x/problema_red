'use client'

import { EntryDispatchGuideData } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { CircleCheck, CircleX, Loader2, X } from 'lucide-react'
import { useState } from 'react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  KeyValuePair,
  NavigationTab,
  CardContent,
  Card,
  Input,
} from 'ui'

import { EntryDispatchGuideDetailsCard } from '../../../_components/entry-dispatch-guide-details-card'
import { EntryDispatchGuideItemsDetailCard } from '../../../_components/entry-dispatch-guide-items-details-card'

interface DetailEntryDispatchGuideDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  entryDispatchGuideData?: KeyValuePair[]
  isLoading?: boolean
  entryDispatchGuide?: EntryDispatchGuideData
  approveGuideFunction?: (id: string) => void
  rejectGuideFunction?: (id: string, rejectedReason: string) => void
  isButtonLoading?: boolean
  isStatusEditable?: boolean
}

export function DetailEntryDispatchGuideDrawer({
  title,
  open,
  onOpenChange,
  entryDispatchGuideData,
  isLoading,
  entryDispatchGuide,
  approveGuideFunction,
  rejectGuideFunction,
  isButtonLoading,
  isStatusEditable,
}: DetailEntryDispatchGuideDrawerProps) {
  const [showRejectedReasonInput, setShowRejectedReasonInput] = useState(false)
  const [rejectedReason, setRejectedReason] = useState('')

  const isReasonValid = rejectedReason.trim().length > 0

  const tabs = [
    {
      value: 'information',
      label: 'Información',
      content: isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          <EntryDispatchGuideDetailsCard entryDispatchGuideData={entryDispatchGuideData} />
          {showRejectedReasonInput && (
            <Card>
              <CardContent>
                <div className="flex flex-col gap-3">
                  <label>Razón de rechazo</label>
                  <Input
                    placeholder="Ej: Errores en la guía, falta de ítems, etc..."
                    value={rejectedReason}
                    onChange={(e) => setRejectedReason(e.target.value)}
                  />
                  <div className="flex justify-end">
                    <Button
                      variant="primary"
                      disabled={!isReasonValid}
                      onClick={() => {
                        rejectGuideFunction?.(entryDispatchGuide!.id!, rejectedReason)
                        setShowRejectedReasonInput(false)
                        onOpenChange?.(false)
                      }}
                    >
                      Rechazar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          {isStatusEditable && (
            <div className="flex flex-row justify-end gap-3">
              <Button
                icon={<CircleCheck size={16} />}
                variant="secondary"
                onClick={() => {
                  approveGuideFunction?.(entryDispatchGuide!.id!)
                  onOpenChange?.(false)
                }}
                loading={isButtonLoading}
              >
                Validar Guía Despacho
              </Button>
              <Button
                icon={<CircleX size={16} />}
                variant="secondary"
                onClick={() => {
                  setShowRejectedReasonInput(!showRejectedReasonInput)
                }}
                loading={isButtonLoading}
              >
                Rechazar Guía Despacho
              </Button>
            </div>
          )}
        </div>
      ),
    },
    {
      value: 'guideDetail',
      label: 'Detalle Guía',
      content: <EntryDispatchGuideItemsDetailCard entryDispatchGuideId={entryDispatchGuide?.id} />,
    },
  ]

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <H1 className="text-lg font-semibold">{title}</H1>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <NavigationTab tabs={tabs} />
      </DrawerContent>
    </Drawer>
  )
}
