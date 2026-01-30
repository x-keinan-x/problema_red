'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { carrierTripChargeTranslation, carrierTripTypeTranslation } from 'translations'

import {
  Button,
  Card,
  CardContent,
  DatePickerOrText,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  H2,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectWithSearch,
  Separator,
  useAlertContext,
} from 'ui'

import { createCarrierTripAction } from '../../_actions/create-carrier-trip.action'
import { timeOptions } from '../../_utils/get-time-options'
import {
  createCarrierTripFormSchema,
  CreateCarrierTripFormSchema,
} from './create-carrier-trip-schema'

type OfferorWithCarriers = {
  id: string
  name: string
  carriers: {
    id: string
    name: string
  }[]
  stores: {
    id: string
    name: string
  }[]
}

interface CreateCarrierTripFormProps {
  onOpenChange?: (open: boolean) => void
  offerorsWithCarriers: OfferorWithCarriers[]
}

export const CreateCarrierTripForm = ({
  onOpenChange,
  offerorsWithCarriers,
}: CreateCarrierTripFormProps) => {
  const { showSuccess, showError } = useAlertContext()
  const [isPending, startTransition] = useTransition()
  const currentYear = new Date().getFullYear()
  const [availableStores, setAvailableStores] = useState<{ id: string; name: string }[]>([])
  const [availableCarriers, setAvailableCarriers] = useState<{ id: string; name: string }[]>([])
  const [isNewCarrier, setIsNewCarrier] = useState(false)

  const form = useForm<CreateCarrierTripFormSchema>({
    resolver: zodResolver(createCarrierTripFormSchema),
    defaultValues: {
      quantity: 1,
    },
  })

  const selectedOfferorId = form.watch('offerorId')
  const dueDateValue = form.watch('dueDate')

  useEffect(() => {
    if (selectedOfferorId) {
      const selectedOfferor = offerorsWithCarriers.find((o) => o.id === selectedOfferorId)
      if (selectedOfferor) {
        setAvailableStores(selectedOfferor.stores || [])
        setAvailableCarriers(selectedOfferor.carriers || [])

        if (selectedOfferor.stores.length > 0) {
          form.setValue('offerorStoreId', selectedOfferor.stores[0].id)
        }

        if (selectedOfferor.carriers.length > 0) {
          form.setValue('carrierName', selectedOfferor.carriers[0].name)
          setIsNewCarrier(false)
        } else {
          form.setValue('carrierName', '')
          setIsNewCarrier(true)
        }
      }
    } else {
      setAvailableStores([])
      setAvailableCarriers([])
      setIsNewCarrier(false)
    }
  }, [selectedOfferorId, offerorsWithCarriers, form])

  const onSubmit = async (data: CreateCarrierTripFormSchema) => {
    startTransition(async () => {
      const result = await createCarrierTripAction(data)

      if (result.success) {
        showSuccess('Transporte creado exitosamente', result.message)
        form.reset()
        onOpenChange?.(false)
      } else {
        showError('Error al crear transporte', result.message)
      }
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <H2 className="text-base font-semibold">Información</H2>
                <Separator />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="offerorId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Oferente</FormLabel>
                      <FormControl>
                        <SelectWithSearch
                          options={offerorsWithCarriers.map((offeror) => ({
                            value: offeror.id,
                            label: offeror.name,
                          }))}
                          value={field.value}
                          onValueChange={field.onChange}
                          placeholder="Seleccionar oferente"
                          searchPlaceholder="Buscar oferente..."
                          emptyText="No se encontraron oferentes"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="offerorStoreId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Local</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                        disabled={!selectedOfferorId || availableStores.length === 0}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccione local" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {availableStores.map((store) => (
                            <SelectItem key={store.id} value={store.id}>
                              {store.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {!isNewCarrier && availableCarriers.length > 0 ? (
                  <FormField
                    control={form.control}
                    name="carrierName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Transporte</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            if (value === 'newCarrier') {
                              setIsNewCarrier(true)
                              form.setValue('carrierName', '')
                            } else {
                              field.onChange(value)
                            }
                          }}
                          value={field.value}
                          disabled={!selectedOfferorId}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Seleccione transporte" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="newCarrier">Agregar nuevo</SelectItem>
                            {availableCarriers.map((carrier) => (
                              <SelectItem key={carrier.id} value={carrier.name}>
                                {carrier.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : (
                  <FormField
                    control={form.control}
                    name="carrierName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Transporte</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Nombre del transporte"
                            disabled={!selectedOfferorId}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cantidad</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                          placeholder="Cantidad"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="charge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Carga</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccione carga" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(carrierTripChargeTranslation).map(([value, label]) => (
                            <SelectItem key={value} value={value}>
                              {label}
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
                  name="detail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Detalle</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Detalle del transporte" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccione tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Object.entries(carrierTripTypeTranslation).map(([value, label]) => (
                            <SelectItem key={value} value={value}>
                              {label}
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
                  name="dueDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha de Vencimiento</FormLabel>
                      <FormControl>
                        <DatePickerOrText
                          value={field.value ? new Date(field.value) : undefined}
                          onChange={(date) => {
                            if (date) {
                              field.onChange(date.toISOString().split('T')[0])
                            } else {
                              field.onChange('')
                            }
                          }}
                          placeholder="dd-mm-aaaa"
                          isEditable
                          calendarDisabled={(date) => {
                            const today = new Date()
                            today.setHours(0, 0, 0, 0)

                            return date < today
                          }}
                          fromYear={currentYear}
                          toYear={currentYear + 20}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="scheduledDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Día Programado</FormLabel>
                      <FormControl>
                        <DatePickerOrText
                          value={field.value ? new Date(field.value) : undefined}
                          onChange={(date) => {
                            if (date) {
                              field.onChange(date.toISOString().split('T')[0])
                            } else {
                              field.onChange('')
                            }
                          }}
                          placeholder="dd-mm-aaaa"
                          isEditable
                          calendarDisabled={(date) => {
                            if (!dueDateValue) {
                              const today = new Date()
                              today.setHours(0, 0, 0, 0)

                              return date < today
                            }

                            const dueDate = new Date(dueDateValue)
                            dueDate.setHours(0, 0, 0, 0)
                            date.setHours(0, 0, 0, 0)

                            return date <= dueDate
                          }}
                          fromYear={currentYear}
                          toYear={currentYear + 20}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="scheduledTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Horario</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccione horario" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {timeOptions.map((time) => (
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
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-4 flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={() => onOpenChange?.(false)}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={isPending} loading={isPending}>
            Crear
          </Button>
        </div>
      </form>
    </Form>
  )
}
