'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CenterSupplyRequestType, DistributionChannel, Priority } from 'domain-clean/enums'
import { Offer } from 'domain-clean/offer/offer.entity'
import { useMemo, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { centerSupplyRequestTypeTranslation, distributionChannelTranslation } from 'translations'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  DatePickerOrText,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  H2,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectWithSearch,
  Separator,
  useAlertContext,
} from 'ui'

import { createCenterSupplyRequestAction } from '../../_actions/create-supply-request.action'
import { getTimeOptions } from '../../_utils/get-time-options'
import { OfferDisplay } from './offer-display'
import { SupplyRequestFormSchema, supplyRequestFormSchema } from './supply-request-schema'

const DAYS_7 = 7
const DAYS_14 = 14
const DAYS_21 = 21
const DAYS_30 = 30

const DAYS_COVERED_OPTIONS: Record<Priority, number[]> = {
  [Priority.VERY_LOW]: [DAYS_7],
  [Priority.LOW]: [DAYS_7],
  [Priority.NORMAL]: [DAYS_7, DAYS_14],
  [Priority.HIGH]: [DAYS_7, DAYS_14, DAYS_21],
  [Priority.VERY_HIGH]: [DAYS_7, DAYS_14, DAYS_21, DAYS_30],
}

interface SupplyRequestFormProps {
  centers: {
    id: string
    name: string
    priority: Priority
  }[]
  onSuccess?: () => void
}

const getDaysCoveredOptions = (priority: Priority | undefined): number[] => {
  if (!priority) return []

  return DAYS_COVERED_OPTIONS[priority] || []
}

export function SupplyRequestForm({ centers, onSuccess }: SupplyRequestFormProps) {
  const [isPending, startTransition] = useTransition()
  const { showSuccess, showError } = useAlertContext()
  const [offerData, setOfferData] = useState<{
    offer: Offer
    centerSupplyRequestId: string
  } | null>(null)

  const form = useForm<SupplyRequestFormSchema>({
    resolver: zodResolver(supplyRequestFormSchema),
  })

  const selectedCenterId = form.watch('centerId')
  const selectedCenter = useMemo(
    () => centers.find((center) => center.id === selectedCenterId),
    [centers, selectedCenterId],
  )
  const daysCoveredOptions = useMemo(
    () => getDaysCoveredOptions(selectedCenter?.priority),
    [selectedCenter],
  )

  const onSubmit = async (data: SupplyRequestFormSchema) => {
    startTransition(async () => {
      const result = await createCenterSupplyRequestAction({
        ...data,
        withdrawalDate: data.withdrawalDate.toISOString(),
      })

      if (result.success) {
        showSuccess('Solicitud ¿Qué hay para mí? creada exitosamente', result.message)
        if (result.data) {
          setOfferData({
            offer: result.data.offer,
            centerSupplyRequestId: result.data.centerSupplyRequestId,
          })
        } else {
          form.reset()
          onSuccess?.()
        }
      } else {
        showError('Error al crear la solicitud ¿Qué hay para mí?', result.message)
      }
    })
  }

  const handleOfferStatusUpdate = () => {
    setOfferData(null)
    form.reset()
    onSuccess?.()
  }

  if (offerData) {
    return (
      <OfferDisplay
        offer={offerData.offer}
        onStatusUpdate={handleOfferStatusUpdate}
        centerSupplyRequestId={offerData.centerSupplyRequestId}
      />
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <Card className="gap-5 p-5">
          <CardHeader className="gap-4 p-0">
            <div className="flex items-center gap-4">
              <H2 className="text-base font-semibold">Configuración</H2>
            </div>
            <Separator />
          </CardHeader>
          <CardContent className="flex flex-col gap-5 p-0">
            <div className="flex w-full gap-[46px]">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="flex flex-1 flex-col gap-2">
                    <FormLabel className="text-base font-normal leading-6 text-secondary-foreground">
                      Tipo
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10 w-full rounded border-2 border-border px-3 py-2">
                          <SelectValue placeholder="Seleccione el tipo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.values(CenterSupplyRequestType).map((type) => (
                          <SelectItem key={type} value={type}>
                            {centerSupplyRequestTypeTranslation[type]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="channel"
                render={({ field }) => (
                  <FormItem className="flex flex-1 flex-col gap-2">
                    <FormLabel className="text-base font-normal leading-6 text-secondary-foreground">
                      Canal
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10 w-full rounded border-2 border-slate-200 px-3 py-2">
                          <SelectValue placeholder="Seleccione el canal" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.values(DistributionChannel)
                          .filter(
                            (channel) =>
                              channel === DistributionChannel.SAN_BERNARDO_WAREHOUSE ||
                              channel === DistributionChannel.RDT,
                          )
                          .map((channel) => (
                            <SelectItem key={channel} value={channel}>
                              {distributionChannelTranslation[channel]}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex w-full gap-[46px]">
              <FormField
                control={form.control}
                name="withdrawalDate"
                render={({ field }) => (
                  <FormItem className="flex flex-1 flex-col gap-2">
                    <FormLabel className="text-base font-normal leading-6 text-secondary-foreground">
                      Fecha de retiro
                    </FormLabel>
                    <FormControl>
                      <DatePickerOrText
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Seleccione la fecha"
                        isEditable={true}
                        calendarDisabled={(date) => {
                          const today = new Date()
                          today.setHours(0, 0, 0, 0)

                          return date < today
                        }}
                        className="h-10 w-full rounded border-2 border-slate-200 px-3 py-2"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="centerId"
                render={({ field }) => (
                  <FormItem className="flex flex-1 flex-col gap-2">
                    <FormLabel className="text-base font-normal leading-6 text-secondary-foreground">
                      Centros
                    </FormLabel>
                    <FormControl>
                      <SelectWithSearch
                        options={centers.map((center) => ({
                          value: center.id,
                          label: center.name,
                        }))}
                        value={field.value}
                        onValueChange={(value) => {
                          field.onChange(value)
                          const newCenter = centers.find((c) => c.id === value)
                          const newOptions = getDaysCoveredOptions(newCenter?.priority)
                          const currentDaysCovered = form.getValues('daysCovered')
                          if (currentDaysCovered && !newOptions.includes(currentDaysCovered)) {
                            form.setValue('daysCovered', newOptions[0] || 0)
                          }
                        }}
                        placeholder="Seleccione el centro"
                        searchPlaceholder="Buscar centro..."
                        emptyText="No se encontraron centros"
                        className="h-10 w-full rounded border-2 border-slate-200 px-3 py-2"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex w-full gap-[46px]">
              <FormField
                control={form.control}
                name="withdrawalTime"
                render={({ field }) => (
                  <FormItem className="flex flex-1 flex-col gap-2">
                    <FormLabel className="text-base font-normal leading-6 text-secondary-foreground">
                      Hora de retiro
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-10 w-full rounded border-2 border-slate-200 px-3 py-2">
                          <SelectValue placeholder="Seleccione la hora" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {getTimeOptions().map((time: { value: string; label: string }) => (
                          <SelectItem key={time.value} value={time.value}>
                            {time.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="daysCovered"
                render={({ field }) => (
                  <FormItem className="flex flex-1 flex-col gap-2">
                    <FormLabel className="text-base font-normal leading-6 text-secondary-foreground">
                      Días para consumir alimentos
                    </FormLabel>
                    <Select
                      onValueChange={(value) => field.onChange(Number(value))}
                      value={field.value?.toString()}
                      disabled={!selectedCenterId}
                    >
                      <FormControl>
                        <SelectTrigger className="h-10 w-full rounded border-2 border-slate-200 px-3 py-2">
                          <SelectValue placeholder="Seleccione los días" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {daysCoveredOptions.map((days) => (
                          <SelectItem key={days} value={days.toString()}>
                            {days} días
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex h-[52px] items-center justify-end gap-3 pr-3">
          <Button type="submit" variant="primary" disabled={isPending} loading={isPending}>
            Ver qué hay para mí
          </Button>
        </div>
      </form>
    </Form>
  )
}
