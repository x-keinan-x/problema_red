'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import React, { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  useAlertContext,
  Button,
  CardContent,
  Card,
} from 'ui'

import { zoneFormSchema, ZoneFormSchema } from './zone-form-schema'

export interface ZoneFormProps {
  defaultValues?: Partial<ZoneFormSchema> & { id?: string }
  handleOnSubmit: (
    input: ZoneFormSchema & { id?: string },
  ) => Promise<{ success: boolean; message: string }>
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
}

export const ZoneForm = ({
  defaultValues,
  handleOnSubmit,
  onOpenChange,
  isEdit = false,
}: ZoneFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showSuccess, showError } = useAlertContext()

  const form = useForm<ZoneFormSchema>({
    resolver: zodResolver(zoneFormSchema),
    defaultValues: {
      name: defaultValues?.name || '',
    },
  })

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues)
    }
  }, [defaultValues, form])

  const onSubmit: SubmitHandler<ZoneFormSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const result = await handleOnSubmit({
        ...data,
        ...(isEdit && { id: defaultValues?.id }),
      })

      if (result.success) {
        showSuccess(isEdit ? 'Zona actualizada' : 'Zona creada', result.message)
        onOpenChange?.(false)
      } else {
        showError(isEdit ? 'Error al actualizar' : 'Error al crear', result.message)
      }
    } catch {
      showError(isEdit ? 'Error al actualizar' : 'Error al crear', 'Ocurrió un error inesperado')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-3">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Glosa zona</FormLabel>
                    <FormControl>
                      <Input placeholder="Ingrese el nombre de la zona" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  loading={isSubmitting}
                >
                  {isEdit ? 'Guardar' : 'Crear'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </Form>
  )
}
