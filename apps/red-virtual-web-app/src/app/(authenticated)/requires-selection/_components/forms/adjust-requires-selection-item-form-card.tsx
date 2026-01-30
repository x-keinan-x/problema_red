'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { AdjustmentType } from 'domain-clean/enums'
import { RequiresSelectionItemPlain } from 'domain-clean/requires-selection-item/requires-selection-item.entity'
import { ScissorsLineDashed, PackagePlus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useGetInventoryAdjustmentReasonsFetcher } from 'src/app/(authenticated)/adjustments/_fetchers/use-list-inventory-adjustment-reasons'

import {
  H1,
  Form,
  Card,
  CardContent,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
  NumericInput,
  Button,
  useAlertContext,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Textarea,
} from 'ui'

import { createRequiresSelectionItemAdjustmentAction } from '../../_actions/create-requires-selection-item-adjustment.action'
import {
  adjustRequiresSelectionItemFormSchema,
  AdjustRequiresSelectionItemFormSchema,
} from './adjust-requires-selection-item-form-schema'

interface AddSelectedItemFormProps {
  title: string
  isNegativeAdjustment: boolean
  itemData?: RequiresSelectionItemPlain
}

export function AdjustRequiresSelectionItemFormCard({
  title,
  isNegativeAdjustment,
  itemData,
}: AddSelectedItemFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const queryClient = useQueryClient()

  const { data: inventoryAdjustmentReasons } = useGetInventoryAdjustmentReasonsFetcher(
    isNegativeAdjustment ? AdjustmentType.NEGATIVE : AdjustmentType.POSITIVE,
  )

  const { showError, showSuccess } = useAlertContext()

  const onSubmit: SubmitHandler<AdjustRequiresSelectionItemFormSchema> = async (data) => {
    try {
      setIsSubmitting(true)

      const result = await createRequiresSelectionItemAdjustmentAction({
        ...data,
        adjustmentType: isNegativeAdjustment ? AdjustmentType.NEGATIVE : AdjustmentType.POSITIVE,
        requiresSelectionItemId: itemData?.id,
      })

      if (result.success) {
        showSuccess('Ajuste creado correctamente en inventario')
        router.refresh()
        queryClient.invalidateQueries({ queryKey: ['requires-selection-item-stats'] })
      } else {
        showError(result.message)
      }
    } catch {
      showError('Error al crear el ajuste')
    } finally {
      setIsSubmitting(false)
    }
  }
  const form = useForm<AdjustRequiresSelectionItemFormSchema>({
    resolver: zodResolver(adjustRequiresSelectionItemFormSchema),
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-row justify-between">
                <div className="flex flex-row items-center gap-2">
                  {isNegativeAdjustment ? (
                    <ScissorsLineDashed size={20} />
                  ) : (
                    <PackagePlus size={20} />
                  )}
                  <H1 className="text-lg font-semibold">{title}</H1>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5 px-5">
                <FormItem className="space-y-1">
                  <FormLabel>Sku</FormLabel>
                  <FormControl>
                    <div className="flex h-10 items-center px-3 text-sm text-foreground">
                      {itemData?.internalSku?.internalSkuDetail?.gloss ?? '-'}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
                <FormItem className="space-y-1">
                  <FormLabel>Cantidad de Kilos</FormLabel>
                  <FormControl>
                    <div className="flex h-10 items-center px-3 text-sm text-foreground">
                      {itemData?.quantity ?? '-'}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
                <FormField
                  control={form.control}
                  name="inventoryAdjustmentReasonId"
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
                <FormField
                  control={form.control}
                  name="quantity"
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
              </div>
              <div className="px-5">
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

              <div className="flex justify-end px-5">
                <Button
                  type="submit"
                  variant="primary"
                  loading={isSubmitting}
                  disabled={isSubmitting}
                >
                  {isNegativeAdjustment ? 'Mermar' : 'Añadir ajuste positivo'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  )
}
