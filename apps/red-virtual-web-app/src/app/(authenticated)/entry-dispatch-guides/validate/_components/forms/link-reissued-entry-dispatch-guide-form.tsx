'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { formatDateToDDMMYYYY } from 'dates'
import { EntryDispatchGuide } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { EntryDispatchGuideStatus } from 'domain-clean/enums'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import {
  Card,
  CardContent,
  H2,
  Separator,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  DatePickerOrText,
  FormMessage,
  Button,
  Input,
  useAlertContext,
} from 'ui'

import { updateEntryDispatchGuideAction } from '../../../_actions/update-entry-dispatch-guide.action'
import {
  LinkReissuedEntryDispatchGuideSchema,
  linkReissuedEntryDispatchGuideSchema,
} from './link-reissued-entry-dispatch-guide-schema'

interface LinkReissuedEntryDispatchGuideFormCardProps {
  entryDispatchGuide?: EntryDispatchGuide
  onOpenChange?: (open: boolean) => void
}

export function LinkReissuedEntryDispatchGuideFormCard({
  entryDispatchGuide,
  onOpenChange,
}: LinkReissuedEntryDispatchGuideFormCardProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()
  const router = useRouter()

  const onSubmit: SubmitHandler<LinkReissuedEntryDispatchGuideSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      if (!entryDispatchGuide?.id) throw new Error('ID is required')

      const { success, message } = await updateEntryDispatchGuideAction({
        id: entryDispatchGuide?.id,
        reissuedGuideNumber: data.guideNumber,
        reissuedGuideDate: data.guideDate.toISOString(),
        status: EntryDispatchGuideStatus.REISSUED,
        requiresReissue: false,
      })
      if (!success) {
        showError(message)

        return
      }
      onOpenChange?.(false)
      showSuccess('Guía de despacho asociada correctamente')
      router.refresh()
    } finally {
      setIsSubmitting(false)
    }
  }

  const form = useForm<LinkReissuedEntryDispatchGuideSchema>({
    resolver: zodResolver(linkReissuedEntryDispatchGuideSchema),
  })

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card className="gap-5 p-5">
            <CardContent>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-5">
                  <H2 className="text-base font-semibold">Editar ítem de GD</H2>
                  <Separator />
                  <div className="grid grid-cols-2 items-center gap-5">
                    <FormItem className="space-y-1">
                      <FormLabel>Rut Emisor</FormLabel>
                      <FormControl>
                        <div className="flex h-10 items-center px-3 text-sm text-foreground">
                          {entryDispatchGuide?.offeror?.rut ?? '-'}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                    <FormItem className="space-y-1">
                      <FormLabel>Nombre Emisor</FormLabel>
                      <FormControl>
                        <div className="flex h-10 items-center px-3 text-sm text-foreground">
                          {entryDispatchGuide?.offeror?.name ?? '-'}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                    <FormItem className="space-y-1">
                      <FormLabel>Número Guía Original</FormLabel>
                      <FormControl>
                        <div className="flex h-10 items-center px-3 text-sm text-foreground">
                          {entryDispatchGuide?.guideNumber ?? '-'}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                    <FormItem className="space-y-1">
                      <FormLabel>Fecha Guía Original</FormLabel>
                      <FormControl>
                        <div className="flex h-10 items-center px-3 text-sm text-foreground">
                          {formatDateToDDMMYYYY(entryDispatchGuide?.guideDate) ?? '-'}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                    <FormField
                      control={form.control}
                      name="guideDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Fecha Guía Reemplazo</FormLabel>
                          <FormControl>
                            <DatePickerOrText
                              value={field.value}
                              onChange={field.onChange}
                              placeholder="Seleccionar fecha"
                              isEditable={true}
                              dateFormat="dd-MM-yyyy"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="guideNumber"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Nº Guía Reemplazo</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Número de guía" />
                          </FormControl>

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    loading={isSubmitting}
                  >
                    Guardar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </>
  )
}
