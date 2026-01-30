'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { PackagingInput } from 'database/schema'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { packagingUnitMeasureTranslation } from 'translations'

import {
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  useAlertContext,
  NumericInput,
} from 'ui'
import { Button } from 'ui/components/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from 'ui/components/form'

import { createPackagingSchema, CreatePackagingSchema } from './create-packaging-schema'

type PackagingFormProps = {
  defaultValues?: Partial<CreatePackagingSchema> & { id?: string; displayId?: string }
  handleOnSubmit: (data: PackagingInput) => Promise<{ success: boolean; message: string }>
  title?: string
  submitLabel?: string
  isEdit?: boolean
  internalSkuDetailId: string
  onOpenChange?: (open: boolean) => void
}

export const PackagingForm = ({
  defaultValues,
  handleOnSubmit,
  isEdit = false,
  internalSkuDetailId,
  onOpenChange,
}: PackagingFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const queryClient = useQueryClient()

  const { showError, showSuccess } = useAlertContext()

  const form = useForm<CreatePackagingSchema>({
    resolver: zodResolver(createPackagingSchema),
    defaultValues: {
      ...defaultValues,
    },
  })

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues)
    }
  }, [defaultValues, form])

  const onSubmit: SubmitHandler<CreatePackagingSchema> = async (data) => {
    setIsSubmitting(true)
    if (isEdit && !defaultValues?.id) throw new Error('No se encontró el id del embalaje')

    try {
      const { success, message } = await handleOnSubmit({
        ...data,
        id: defaultValues?.id,
        internalSkuDetailId,
      })

      if (!success) {
        showError(message)

        return
      }
      showSuccess(
        isEdit
          ? 'Guía de despacho actualizada exitosamente'
          : 'Guía de despacho creada exitosamente',
      )
      onOpenChange?.(false)
      queryClient.invalidateQueries({ queryKey: ['get-packagings-by-internal-sku-id'] })
      queryClient.invalidateQueries({ queryKey: ['get-packaging'] })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {defaultValues && (
            <FormItem className="space-y-1">
              <FormLabel>Código</FormLabel>
              <FormControl>
                <div className="flex h-10 items-center px-3 text-sm text-foreground">
                  {defaultValues?.displayId}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-5">
              <FormField
                control={form.control}
                name={'unitMeasure'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unidad de medida</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Seleccione la unidad de medida" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(packagingUnitMeasureTranslation).map(([key, value]) => (
                          <SelectItem key={key} value={key}>
                            {value}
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
                name={'description'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{'Descripción embalaje'}</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Descripción embalaje" />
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
                    <FormLabel>Peso volumen</FormLabel>
                    <FormControl>
                      <NumericInput
                        {...field}
                        placeholder="Cantidad de unidades"
                        onValueChange={(values) => field.onChange(values.floatValue)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="divisible"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel>Divisible Por</FormLabel>
                    <FormControl>
                      <NumericInput
                        {...field}
                        placeholder="Divisible"
                        onValueChange={(values) => field.onChange(values.floatValue)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="primary" loading={isSubmitting}>
                Agregar
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </>
  )
}
