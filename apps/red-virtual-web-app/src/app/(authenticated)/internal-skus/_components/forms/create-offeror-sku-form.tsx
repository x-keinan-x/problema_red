'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { createOfferorSkuWithIncomingSkuLogicAction } from 'src/app/(authenticated)/entry-dispatch-guides/_actions/create-offeror-sku-with-incoming-sku-logic.action'

import {
  Card,
  CardContent,
  H2,
  Separator,
  useAlertContext,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Button,
  Input,
} from 'ui'

import { SelectInternalSkuDetails } from '../../../_components/selects-with-use-query/select-internal-sku-details'
import { SelectOfferors } from '../../../_components/selects-with-use-query/select-offeror'
import { createOfferorSkuAction } from '../../../entry-dispatch-guides/_actions/create-offeror-sku.action'
import { createOfferorSkuFormSchema, CreateOfferorSkuSchema } from './create-offeror-sku-schema'

interface EntryDispatchGuideItemFormCardProps {
  onChange?: (open: boolean) => void
  offerorId?: string
  offerorCode?: string
  incomingSkuId?: string
}

export function CreateOfferorSkuFormCard({
  onChange,
  offerorId,
  offerorCode,
  incomingSkuId,
}: EntryDispatchGuideItemFormCardProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const router = useRouter()

  const handleOnChange = () => {
    onChange?.(false)
  }

  const onSubmit: SubmitHandler<CreateOfferorSkuSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const { success, message } = incomingSkuId
        ? await createOfferorSkuWithIncomingSkuLogicAction({ ...data, incomingSkuId })
        : await createOfferorSkuAction(data)

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Sku de oferente creado exitosamente')
      handleOnChange()
      router.refresh()
    } finally {
      setIsSubmitting(false)
    }
  }

  const form = useForm<CreateOfferorSkuSchema>({
    resolver: zodResolver(createOfferorSkuFormSchema),
  })

  useEffect(() => {
    if (offerorId) {
      form.setValue('offerorId', offerorId)
    }
    if (offerorCode) {
      form.setValue('code', offerorCode)
    }
  }, [offerorId, offerorCode, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-5">
                <div className="flex flex-row justify-between">
                  <H2 className="text-base font-semibold">Agregar Sku de oferente</H2>
                  {onChange && (
                    <Button variant="link" type="button">
                      <X size={16} onClick={handleOnChange} />
                    </Button>
                  )}
                </div>
                <Separator />

                <div className="grid grid-cols-2 items-center gap-5">
                  {!offerorId && (
                    <FormField
                      control={form.control}
                      name="offerorId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Oferente</FormLabel>
                          <SelectOfferors
                            onValueChange={field.onChange}
                            value={field.value}
                            buttonIconClassName="ml-[340px]"
                          />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                  <FormField
                    control={form.control}
                    name="code"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Código</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Código de Sku de oferente"
                            disabled={!!offerorCode}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="internalSkuId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sku interno</FormLabel>
                        <SelectInternalSkuDetails
                          onValueChange={field.onChange}
                          value={field.value}
                          buttonIconClassName="ml-[340px]"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <div className="flex flex-row gap-4">
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={isSubmitting}
                    onClick={handleOnChange}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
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
  )
}
