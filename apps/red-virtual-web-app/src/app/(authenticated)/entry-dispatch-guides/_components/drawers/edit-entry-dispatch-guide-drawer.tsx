'use client'

import { EntryDispatchGuideData } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { EntryDispatchGuideStatus } from 'domain-clean/enums'
import { Loader2, Pencil, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import {
  Drawer,
  DrawerContent,
  Button,
  H1,
  DrawerHeader,
  DrawerClose,
  KeyValuePair,
  useAlertContext,
} from 'ui'

import { updateEntryDispatchGuideAction } from '../../_actions/update-entry-dispatch-guide.action'
import { EntryDispatchGuideDetailsCard } from '../entry-dispatch-guide-details-card'
import { EntryDispatchGuideItemsDetailCard } from '../entry-dispatch-guide-items-details-card'
import { EntryDispatchGuideItemFormCard } from '../forms/entry-dispatch-guide-item-form-card'

interface EditEntryDispatchGuideDrawerProps {
  title: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  entryDispatchGuideData?: KeyValuePair[]
  isLoading?: boolean
  offerorId?: string
  entryDispatchGuide?: EntryDispatchGuideData
}

export function EditEntryDispatchGuideDrawer({
  title,
  open,
  onOpenChange,
  entryDispatchGuideData,
  isLoading,
  offerorId,
  entryDispatchGuide,
}: EditEntryDispatchGuideDrawerProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { showError, showSuccess } = useAlertContext()

  const changeEntryDispatchGuideStatusToPendingValidation = async () => {
    setIsSubmitting(true)
    try {
      if (!entryDispatchGuide?.id)
        throw new Error('No fue encontrada la guía de despacho a validar')

      const { success, message } = await updateEntryDispatchGuideAction({
        id: entryDispatchGuide?.id,
        status: EntryDispatchGuideStatus.PENDING_VALIDATION,
      })
      if (!success) {
        showError(message)

        return
      }
      showSuccess('Guía de despacho enviada a validación')
      router.refresh()
      onOpenChange?.(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="h-screen gap-4 overflow-y-auto overflow-x-hidden rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Pencil size={20} />
              <H1 className="text-lg font-semibold">{title}</H1>
            </div>
            <div className="flex flex-row gap-5">
              <Button
                variant={'primary'}
                onClick={changeEntryDispatchGuideStatusToPendingValidation}
                loading={isSubmitting}
              >
                Enviar a validar
              </Button>
              <DrawerClose asChild>
                <Button variant="link">
                  <X size={20} />
                </Button>
              </DrawerClose>
            </div>
          </div>
        </DrawerHeader>
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <EntryDispatchGuideDetailsCard entryDispatchGuideData={entryDispatchGuideData} />
        )}
        <EntryDispatchGuideItemFormCard
          offerorId={offerorId}
          entryDispatchGuide={entryDispatchGuide}
        />
        <EntryDispatchGuideItemsDetailCard
          offerorId={offerorId}
          entryDispatchGuideId={entryDispatchGuide?.id}
          isEditable
        />
      </DrawerContent>
    </Drawer>
  )
}
