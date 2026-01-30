'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { Link, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { useGetInternalSkuDetailByOfferorSkuFetcher } from 'src/app/(authenticated)/entry-dispatch-guides/_fetchers/use-get-internal-sku-from-offeror-sku.fetcher'
import { CreateInternalSkuFormCard } from 'src/app/(authenticated)/internal-skus/_components/forms/create-internal-sku-form'
import { CreateOfferorSkuFormCard } from 'src/app/(authenticated)/internal-skus/_components/forms/create-offeror-sku-form'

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
  NumericInput,
  useAlertContext,
} from 'ui'
import { cn } from 'ui/lib/utils'

import { createDonationBoxItemAction } from '../_actions/create-donation-box-item.action'
import { updateDonationBoxItemAction } from '../_actions/update-donation-box-item.action'
import { donationBoxItemFormSchema, DonationBoxItemFormSchema } from './donation-box-item-schema'

interface DonationBoxItemFormCardProps {
  offerorId: string
  donationBoxId?: string
  defaultValues?: Partial<DonationBoxItemFormSchema> & { id?: string }
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
}

export function DonationBoxItemFormCard({
  offerorId,
  donationBoxId,
  defaultValues,
  onOpenChange,
  isEdit = false,
}: DonationBoxItemFormCardProps) {
  const [offerorSkuCode, setOfferorSkuCode] = useState<string>()
  const [showCreateOfferorSkuForm, setShowCreateOfferorSkuForm] = useState(false)
  const [showCreateInternalSkuForm, setShowCreateInternalSkuForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const queryClient = useQueryClient()

  const router = useRouter()

  const { showError, showSuccess } = useAlertContext()

  const handleCreateOfferorSkuForm = () => {
    setShowCreateOfferorSkuForm(true)
    setShowCreateInternalSkuForm(false)
  }

  const handleCreateInternalSkuForm = () => {
    setShowCreateInternalSkuForm(true)
    setShowCreateOfferorSkuForm(false)
  }

  const form = useForm<DonationBoxItemFormSchema>({
    resolver: zodResolver(donationBoxItemFormSchema),
    defaultValues,
  })

  useEffect(() => {
    if (defaultValues) {
      form.reset({
        ...defaultValues,
      })
      setOfferorSkuCode(defaultValues.offerorSku)
    }
  }, [defaultValues, form])

  const onSubmit: SubmitHandler<DonationBoxItemFormSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      if (!internalSku?.id) throw new Error('Internal Sku id required')
      if (!isEdit && !donationBoxId) throw new Error('Donation box id required')
      if (isEdit && !defaultValues?.id) throw new Error('ID is required for update')

      const { success, message } = isEdit
        ? await updateDonationBoxItemAction({
            ...data,
            id: defaultValues!.id!,
            expirationDate: data.expirationDate.toISOString(),
          })
        : await createDonationBoxItemAction({
            ...data,
            offerorSkuCode: data.offerorSku,
            donationBoxId: donationBoxId!,
            internalSkuId: internalSku?.id,
            expirationDate: data.expirationDate.toISOString(),
          })

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Ítem de caja de donación creado exitosamente')
      onOpenChange?.(false)
      router.refresh()
      queryClient.invalidateQueries({ queryKey: ['get-donation-box-items-list'] })
    } finally {
      setIsSubmitting(false)
    }
  }

  const { data } = useGetInternalSkuDetailByOfferorSkuFetcher(offerorSkuCode, offerorId)
  const internalSku = data === null ? null : data?.internalSku

  return (
    <>
      {showCreateOfferorSkuForm && (
        <CreateOfferorSkuFormCard onChange={setShowCreateOfferorSkuForm} offerorId={offerorId} />
      )}
      {showCreateInternalSkuForm && (
        <CreateInternalSkuFormCard onOpenChange={setShowCreateInternalSkuForm} />
      )}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card className="gap-5 p-5">
            <CardContent>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-5">
                  <div className="flex flex-row justify-between">
                    <H2 className="text-base font-semibold">
                      {isEdit ? 'Editar Ítem' : 'Agregar Ítem'}
                    </H2>
                  </div>
                  <Separator />
                  <div className="flex flex-col gap-5">
                    {!isEdit && (
                      <FormField
                        control={form.control}
                        name="offerorSku"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel>Sku Oferente</FormLabel>
                            <div className="grid grid-cols-2 gap-5">
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="Sku Oferente"
                                  onBlur={() => {
                                    setOfferorSkuCode(field.value)
                                  }}
                                  className={cn(
                                    internalSku === null &&
                                      'border-red-500 focus-visible:ring-red-500',
                                    internalSku && 'border-green-500 focus-visible:ring-green-500',
                                  )}
                                />
                              </FormControl>
                              <div className="flex flex-row gap-5">
                                <Button
                                  className="px-3 py-2 text-sm"
                                  type="button"
                                  variant="secondary"
                                  icon={<Link size={16} />}
                                  onClick={handleCreateOfferorSkuForm}
                                >
                                  Asociar Sku Oferente
                                </Button>
                                <Button
                                  className="px-3 py-2 text-sm"
                                  type="button"
                                  variant="secondary"
                                  icon={<Plus size={16} />}
                                  onClick={handleCreateInternalSkuForm}
                                >
                                  Crear Sku interno
                                </Button>
                              </div>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                    <div className="grid grid-cols-2 items-center gap-5">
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
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="flex flex-row gap-2">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={internalSku === null}
                      loading={isSubmitting}
                    >
                      {isEdit ? 'Editar' : 'Agregar'}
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
