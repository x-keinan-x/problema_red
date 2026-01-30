'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { AdjustmentType } from 'domain-clean/enums'
import { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { SelectItemsGroups } from 'src/app/(authenticated)/_components/selects-with-use-query/select-items-group'
import { SelectOfferors } from 'src/app/(authenticated)/_components/selects-with-use-query/select-offeror'
import { useGetPackagingsByInternalSkuDetailIdFetcher } from 'src/app/(authenticated)/_fetchers/use-get-packagings-by-internal-sku-id.fetcher'
import { useGetInventoryAdjustmentReasonsFetcher } from 'src/app/(authenticated)/adjustments/_fetchers/use-list-inventory-adjustment-reasons'
import { useGetInternalSkuDetailByOfferorSkuFetcher } from 'src/app/(authenticated)/entry-dispatch-guides/_fetchers/use-get-internal-sku-from-offeror-sku.fetcher'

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
  Switch,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  NumericInput,
  useAlertContext,
  Textarea,
} from 'ui'

import { createInventoryItemAction } from '../../_actions/create-inventory-item.action'
import {
  InventoryItemFormSchema,
  inventoryItemFormSchema,
} from './create-inventory-item-form-schema'

interface InventoryItemFormCardProps {
  onOpenChange?: (open: boolean) => void
}

export function InventoryItemFormCard({ onOpenChange }: InventoryItemFormCardProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [offerorSkuCode, setOfferorSkuCode] = useState<string>()
  const [offerorId, setOfferorId] = useState<string>()

  const { showError, showSuccess } = useAlertContext()

  const { data: inventoryAdjustmentReasons } = useGetInventoryAdjustmentReasonsFetcher(
    AdjustmentType.POSITIVE,
  )

  const form = useForm<InventoryItemFormSchema>({
    resolver: zodResolver(inventoryItemFormSchema),
    defaultValues: { requiresSelection: false },
  })

  const { data } = useGetInternalSkuDetailByOfferorSkuFetcher(offerorSkuCode, offerorId)
  const internalSku = data === null ? null : data?.internalSku

  const { data: packagings } = useGetPackagingsByInternalSkuDetailIdFetcher(
    internalSku?.internalSkuDetail?.id,
  )

  const onSubmit: SubmitHandler<InventoryItemFormSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const packaging = packagings?.find((item) => item.id === data.packagingId)

      const { success, message } = await createInventoryItemAction({
        data: {
          ...data,
          quantity: data.adjustmentQuantity,
          offerorSkuCode: data.offerorSku,
          expirationDate: data.expirationDate.toISOString(),
          internalSkuId: internalSku?.id ?? '',
          weight:
            internalSku?.internalSkuDetail?.volumeWeight && packaging?.quantity
              ? internalSku.internalSkuDetail.volumeWeight *
                packaging.quantity *
                data.adjustmentQuantity
              : 0,
        },
        inventoryAdjustmentData: {
          quantity: data.adjustmentQuantity,
          inventoryAdjustmentReasonId: data.reasonId,
          adjustmentType: AdjustmentType.POSITIVE,
        },
      })
      if (!success) {
        showError(message)

        return
      }
      onOpenChange?.(false)
      setOfferorSkuCode(undefined)
      showSuccess('Item de guía de despacho creado exitosamente')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card className="gap-5 p-5">
            <CardContent>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-5">
                  <H2 className="text-base font-semibold">Añadir ítem a inventario</H2>
                  <Separator />
                  <div className="grid grid-cols-2 items-center gap-5">
                    <FormField
                      control={form.control}
                      name="offerorId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Oferente</FormLabel>
                          <SelectOfferors
                            onValueChange={(value) => {
                              field.onChange(value)
                              setOfferorId(value)
                            }}
                            value={field.value}
                            buttonIconClassName="ml-[340px]"
                          />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="entryDispatchGuideNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nº Guía de despacho</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Número de la guía de despacho asociada"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="offerorSku"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Sku Oferente</FormLabel>

                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Sku Oferente"
                              onBlur={() => {
                                setOfferorSkuCode(field.value)
                                form.setValue('packagingId', '')
                              }}
                              className={`
                                ${internalSku === null ? 'border-red-500 focus-visible:ring-red-500' : ''}
                                ${internalSku ? 'border-green-500 focus-visible:ring-green-500' : ''}
                              `}
                              disabled={!offerorId}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="itemsGroupId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Grupo de ítems</FormLabel>

                          <SelectItemsGroups
                            onValueChange={field.onChange}
                            value={field.value}
                            buttonIconClassName="ml-[340px]"
                          />

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={'packagingId'}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Embalaje</FormLabel>

                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            {...field}
                          >
                            <FormControl>
                              <SelectTrigger
                                className="w-full"
                                disabled={!packagings || packagings.length === 0}
                              >
                                <SelectValue placeholder="Seleccione un embalaje" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {packagings?.map((packaging) => (
                                <SelectItem key={packaging.id} value={packaging.id}>
                                  {packaging.description}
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
                      name="expirationDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Vencimiento</FormLabel>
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
                      name="unitPrice"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Precio unitario</FormLabel>
                          <FormControl>
                            <NumericInput
                              {...field}
                              placeholder="Precio unitario"
                              onValueChange={(values) => field.onChange(values.floatValue)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="requiresSelection"
                      render={({ field }) => (
                        <FormItem className="flex flex-col space-x-2">
                          <FormLabel>¿Requiere selección?</FormLabel>
                          <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                  <H2 className="text-base font-semibold">Ajuste positivo</H2>
                  <Separator />
                  <div className="flex flex-col gap-5">
                    <div className="grid grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="adjustmentQuantity"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel>Cantidad</FormLabel>
                            <FormControl>
                              <NumericInput
                                {...field}
                                placeholder="Cantidad"
                                onValueChange={(values) => field.onChange(values.floatValue)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="reasonId"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel>Motivo</FormLabel>
                            <FormControl>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                                {...field}
                              >
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Selecciona un motivo" />
                                </SelectTrigger>

                                <SelectContent>
                                  {inventoryAdjustmentReasons?.map((reason) => (
                                    <SelectItem key={reason.id} value={reason.id}>
                                      {reason.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="observation"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel>Observaciones</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Observaciones sobre la merma del ítem"
                              className="min-h-[80px]"
                              {...field}
                              value={field.value ?? undefined}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="flex flex-row gap-2">
                    {onOpenChange && (
                      <Button
                        type="button"
                        variant="secondary"
                        disabled={isSubmitting || internalSku === null}
                        onClick={() => onOpenChange?.(false)}
                      >
                        Cancelar
                      </Button>
                    )}
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting || internalSku === null}
                      loading={isSubmitting}
                    >
                      Agregar
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </>
  )
}
