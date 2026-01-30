'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import FormAddressFields from '@shared-components/forms/address-fields'
import { useQueryClient } from '@tanstack/react-query'
import { OfferorStoreStatus } from 'domain-clean/enums'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { offerorStoreStatusTranslation } from 'translations'

import {
  H2,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  useAlertContext,
  CardContent,
  Card,
  Button,
  NumericInput,
} from 'ui'

import {
  CreateOfferorStoreSchema,
  createOfferorStoreFormSchema,
} from '../../(authenticated)/offerors/_components/forms/create-offeror-store-schema'

type OfferorStoreFormProps = {
  defaultValues?: Partial<CreateOfferorStoreSchema>
  handleOnSubmit: (data: CreateOfferorStoreSchema & { id?: string }) => Promise<{
    success: boolean
    message: string
  }>
  isEdit?: boolean
  onOpenChange?: (open: boolean) => void
  id?: string
  offerorId: string
}

export const OfferorStoreForm = ({
  defaultValues,
  handleOnSubmit,
  isEdit = false,
  onOpenChange,
  offerorId,
  id,
}: OfferorStoreFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const queryClient = useQueryClient()

  const { showError, showSuccess } = useAlertContext()

  const onClose = () => {
    form.reset()
    onOpenChange?.(false)
  }

  const form = useForm<CreateOfferorStoreSchema>({
    resolver: zodResolver(createOfferorStoreFormSchema),
    defaultValues: {
      ...defaultValues,
      offerorId,
      status: OfferorStoreStatus.ACTIVE,
    },
  })

  // Necessary for when defaultValues is empty at first render and then gets populated
  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues)
    }
  }, [defaultValues, form])

  useEffect(() => {
    if (offerorId) {
      form.setValue('offerorId', offerorId)
    }
  }, [offerorId, form])

  const onSubmit = async (data: Omit<CreateOfferorStoreSchema, 'offerorId'>) => {
    setIsSubmitting(true)
    const result = await handleOnSubmit({ ...data, offerorId, id })
    if (result.success) {
      // Note: Cache invalidation is handled in the parent component
      queryClient.invalidateQueries({ queryKey: ['list-stores'] })
      showSuccess(result.message)
      onClose()
    } else {
      showError(result.message)
    }
    setIsSubmitting(false)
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
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name={'name'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Nombre'}</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Nombre del local" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'status'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Estado'}</FormLabel>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Seleccione el estado" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(OfferorStoreStatus).map(([key, value]) => (
                              <SelectItem key={key} value={key}>
                                {offerorStoreStatusTranslation[value]}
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
                    name={'internalCode'}
                    disabled={isEdit}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Código Local'}</FormLabel>
                        <FormControl>
                          <NumericInput
                            {...field}
                            placeholder="Código del local"
                            onValueChange={(values) => field.onChange(values.floatValue)}
                            disabled={isEdit}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'retirementSchedule'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Horario Retiro'}</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            value={field.value ?? ''}
                            placeholder="Horario de retiro"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={'retirementNotes'}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{'Nota Retiro'}</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value ?? ''} placeholder="Nota Retiro" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormAddressFields
                    form={form}
                    defaultValues={defaultValues}
                    names={{
                      region: 'region',
                      commune: 'commune',
                      streetAddress: 'addressStreet',
                      streetNumber: 'addressNumber',
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="primary" className="text-sm" loading={isSubmitting}>
                {isEdit ? 'Guardar cambios' : 'Crear'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  )
}
