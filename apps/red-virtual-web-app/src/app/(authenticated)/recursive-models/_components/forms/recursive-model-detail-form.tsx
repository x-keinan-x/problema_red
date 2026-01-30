'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { RecursiveModelDetailInput } from 'database/schema'
import React, { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  useAlertContext,
  Button,
  CardContent,
  Card,
  Switch,
  NumericInput,
  FormMessage,
} from 'ui'

import {
  createRecursiveModelDetailFormSchema,
  CreateRecursiveModelDetailSchema,
} from './create-recursive-model-detail-form-schema'

export interface RecursiveModelDetailFormProps {
  recursiveModelId?: string
  defaultValues?: Partial<CreateRecursiveModelDetailSchema> & { id?: string }
  handleOnSubmit: (
    input: RecursiveModelDetailInput & { id?: string },
  ) => Promise<{ success: boolean; message: string }>
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
}

export const RecursiveModelDetailForm = ({
  recursiveModelId,
  defaultValues,
  handleOnSubmit,
  onOpenChange,
  isEdit = false,
}: RecursiveModelDetailFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const queryClient = useQueryClient()

  const form = useForm<CreateRecursiveModelDetailSchema>({
    resolver: zodResolver(createRecursiveModelDetailFormSchema),
    defaultValues: {
      ...defaultValues,
      notify: false,
    },
  })

  const onSubmit: SubmitHandler<CreateRecursiveModelDetailSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      if (!recursiveModelId) throw new Error('Recursive model Id is required')

      const { success, message } = await handleOnSubmit({
        ...data,
        recursiveModelId,
        ...(isEdit && { id: defaultValues?.id }),
      })

      if (!success) {
        showError(message)

        return
      }
      queryClient.invalidateQueries({ queryKey: ['list-recursive-model-detail'] })

      showSuccess(
        isEdit
          ? 'Detalle de modelo recursivo actualizado exitosamente'
          : 'Detalle de modelo recursivo creado exitosamente',
      )
      onOpenChange?.(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardContent>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-5">
                  <FormField
                    control={form.control}
                    name="distance"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel>Distancia en Km</FormLabel>
                        <FormControl>
                          <NumericInput
                            {...field}
                            placeholder="Ditancia"
                            onValueChange={(values) => field.onChange(values.floatValue)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="notify"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2">
                        <div className="flex flex-col gap-3">
                          <FormLabel>Avisar a Red</FormLabel>
                          <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                          </FormControl>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
                <div className="flex flex-row justify-end gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={isSubmitting}
                    onClick={() => onOpenChange?.(false)}
                  >
                    Cancelar
                  </Button>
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
    </>
  )
}
