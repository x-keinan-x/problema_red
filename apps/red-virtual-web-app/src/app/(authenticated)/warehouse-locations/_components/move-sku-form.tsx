'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import React, { useMemo, useTransition } from 'react'
import { useForm } from 'react-hook-form'

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Button,
  Card,
  CardHeader,
  CardContent,
  H2,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useAlertContext,
} from 'ui'

import { moveSkuAction } from '../_actions/move-sku.action'
import { moveSkuFormSchema, MoveSkuSchema } from './move-sku-schema'
import { SkusColumns } from './skus-list.columns'
import { LocationsWithSublocations } from './warehouse-locations-tabs-wrapper'

interface MoveSkuFormProps {
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
  sku?: SkusColumns
  locationName?: string
  locationsWithSublocations: LocationsWithSublocations[]
  fromLocationId?: string
}

export const MoveSkuForm = ({ 
  onOpenChange,
  onSuccess,
  sku,
  locationName,
  locationsWithSublocations,
  fromLocationId,
}: MoveSkuFormProps) => {
  const { showError, showSuccess } = useAlertContext()
  const [isPending, startTransition] = useTransition()
  
  const form = useForm<MoveSkuSchema>({
    resolver: zodResolver(moveSkuFormSchema),
  })

  const selectedLocationId = form.watch('toLocationId')

  const availableSublocations = useMemo(() => {
    const location = locationsWithSublocations.find((loc) => loc.locationId === selectedLocationId)

    return location?.sublocations.filter(
      (sublocation) => sublocation.sublocationId !== sku?.sublocationId
    ) ?? []
  }, [selectedLocationId, locationsWithSublocations, sku?.sublocationId])

  const onSubmit = async (data: MoveSkuSchema) => {
    startTransition(async () => {
      const result = await moveSkuAction({
        warehouseInventoryItemId: sku?.id ?? '',
        fromLocationId: fromLocationId ?? '',
        fromSublocationId: sku?.sublocationId ?? '',
        toLocationId: data.toLocationId,
        toSublocationId: data.toSublocationId,
      })

      if (result.success) {
        showSuccess('SKU movido', result.message)
        onSuccess?.()
        onOpenChange(false)
      } else {
        showError('Error al mover SKU', result.message)
      }
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card className="gap-5 p-5">
            <CardHeader className="p-0">
              <H2 className="text-base font-semibold">Mover Sku de Ubicación</H2>
            </CardHeader>
            <CardContent className="space-y-5">
              {sku && (
                <>
                  <div className="flex gap-11">
                    <div className="flex-1">
                      <div className="mb-4 text-sm font-medium text-gray-600">Sku</div>
                      <div className="text-sm">{sku.skuCode}</div>
                    </div>
                    <div className="flex-1">
                      <div className="mb-4 text-sm font-medium text-gray-600">Ubicación</div>
                      <div className="text-sm">{locationName}</div>
                    </div>
                    <div className="flex-1">
                      <div className="mb-4 text-sm font-medium text-gray-600">SubUbicación</div>
                      <div className="text-sm">{sku.sublocationName}</div>
                    </div>
                  </div>
                  <div className="border-t border-gray-200"></div>
                </>
              )}
              <div className="flex w-full gap-11">
                <FormField
                  control={form.control}
                  name="toLocationId"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Ubicación</FormLabel>
                      <Select onValueChange={(value) => {
                        field.onChange(value)
                        form.setValue('toSublocationId', '')
                      }} value={field.value || ''}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccionar ubicación" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {locationsWithSublocations.map((location) => (
                            <SelectItem key={location.locationId} value={location.locationId}>
                              {location.locationName}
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
                  name="toSublocationId"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>SubUbicación</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        value={field.value || ''}
                        disabled={!selectedLocationId}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue 
                              placeholder={selectedLocationId ? 'Seleccionar sububicación' : 'Selecciona ubicación primero'} 
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {availableSublocations.map((sublocation) => (
                            <SelectItem key={sublocation.sublocationId} value={sublocation.sublocationId}>
                              {sublocation.sublocationName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button 
                  type="button" 
                  variant="secondary" 
                  onClick={() => onOpenChange(false)}
                  disabled={isPending}
                >
                  Cancelar
                </Button>
                <Button type="submit" variant="primary" disabled={isPending} loading={isPending}>
                  Guardar cambios
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  )
}
