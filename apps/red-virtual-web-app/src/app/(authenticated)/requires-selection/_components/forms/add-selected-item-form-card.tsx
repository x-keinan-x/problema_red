'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { RequiresSelectionItemPlain } from 'domain-clean/requires-selection-item/requires-selection-item.entity'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useGetPackagingsByInternalSkuDetailIdFetcher } from 'src/app/(authenticated)/_fetchers/use-get-packagings-by-internal-sku-id.fetcher'

import {
  H1,
  Form,
  Card,
  CardContent,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  FormField,
  NumericInput,
  Button,
  useAlertContext,
} from 'ui'

import { addRequiresSelectionItemAction } from '../../_actions/add-requires-selection-item.action'
import {
  addSelectedItemFormSchema,
  AddSelectedItemFormSchema,
} from './add-selected-item-form-schema'

interface AddSelectedItemFormProps {
  title: string
  requiresSelectionItemId?: string
  itemData?: RequiresSelectionItemPlain
}

export function AddSelectedItemFormCard({
  title,
  itemData,
  requiresSelectionItemId,
}: AddSelectedItemFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const queryClient = useQueryClient()

  const { showError, showSuccess } = useAlertContext()

  const { data: packagings } = useGetPackagingsByInternalSkuDetailIdFetcher(
    itemData?.internalSku?.internalSkuDetail?.id,
  )

  const totalAmount = itemData?.quantity ?? 0

  const [localSelectedAmount, setLocalSelectedAmount] = useState(
    itemData?.selectedAmount ?? 0,
  )

  useEffect(() => {
    setLocalSelectedAmount(itemData?.selectedAmount ?? 0)
  }, [itemData?.selectedAmount])
  const maxSelection = Math.max(0, totalAmount - localSelectedAmount)
  const onSubmit: SubmitHandler<AddSelectedItemFormSchema> = async (data) => {
    try {
      setIsSubmitting(true)

      const result = await addRequiresSelectionItemAction({
        ...data,
        requiresSelectionItemId: requiresSelectionItemId ?? '',
        considerWeight: false,
        entryDispatchGuideId: itemData?.entryDispatchGuideId ?? '',
        internalSkuId: itemData?.internalSkuId ?? '',
        unitPrice: itemData?.unitPrice ?? 0,
        expirationDate: itemData?.expirationDate ?? '',
        weight: itemData?.quantity ?? 0,
      })

      if (result.success) {
        setLocalSelectedAmount(prev => prev + data.quantity)
        showSuccess('Ítem creado correctamente en inventario')
        form.reset({
          packagingId: '',
          quantity: 0,
        })
        router.refresh()
        queryClient.invalidateQueries({ queryKey: ['requires-selection-item-stats'] })
        queryClient.invalidateQueries({
          queryKey: ['get-adjustments-and-entry-dispatch-guide-items'],
        })
      } else {
        showError(result.message)
      }
    } catch {
      showError('Error al crear el ítem en inventario')
    } finally {
      setIsSubmitting(false)
    }
  }
  const form = useForm<AddSelectedItemFormSchema>({
    resolver: zodResolver(addSelectedItemFormSchema(maxSelection)),
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-row justify-between">
                <div className="flex flex-row items-center gap-2">
                  <Plus size={20} />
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
                  name={'packagingId'}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Embalaje</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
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
                  name="quantity"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Cantidad{' '}
                        <span className="text-muted-foreground">
                          (Máx: {maxSelection})
                        </span>
                      </FormLabel>
                      <FormControl>
                        <NumericInput
                          {...field}
                          placeholder="Cantidad"
                          onValueChange={(values) => {
                          const value = values.floatValue ?? 0
                          field.onChange(value)
                        }}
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
                  Agregar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  )
}
