'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import React, { useState } from 'react'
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
  H2,
  Separator,
} from 'ui'

import {
  createComplementaryGroupFormSchema,
  CreateComplementaryGroupSchema,
} from './create-complementary-group-schema'

export interface ComplementaryGroupFormProps {
  defaultValues?: Partial<CreateComplementaryGroupSchema> & { id?: string; groupNumber?: number }
  handleOnSubmit: (
    input: CreateComplementaryGroupSchema & { id?: string; associatedProductIds?: string[] },
  ) => Promise<{ success: boolean; message: string }>
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
  associatedProductIds?: string[]
  formId?: string
  hideSubmit?: boolean
}

export const ComplementaryGroupForm = ({
  defaultValues,
  handleOnSubmit,
  onOpenChange,
  isEdit = false,
  associatedProductIds = [],
  formId,
  hideSubmit = false,
}: ComplementaryGroupFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showSuccess, showError } = useAlertContext()
  const queryClient = useQueryClient()

  const form = useForm<CreateComplementaryGroupSchema>({
    resolver: zodResolver(createComplementaryGroupFormSchema),
    defaultValues: {
      name: defaultValues?.name || '',
    },
  })

  const onSubmit: SubmitHandler<CreateComplementaryGroupSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const result = await handleOnSubmit({
        ...data,
        ...(isEdit && { id: defaultValues?.id }),
        associatedProductIds,
      })

      if (result.success) {
        showSuccess(
          isEdit ? 'Grupo complementario actualizado' : 'Grupo complementario creado',
          result.message,
        )
        queryClient.invalidateQueries({ queryKey: ['list-paginated-complementary-groups'] })
        onOpenChange?.(false)
        form.reset()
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
      <form id={formId} onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col gap-3">
          <H2>Información</H2>
          <Separator />
        </div>

        <div className="grid grid-cols-2 gap-5">
          {isEdit && defaultValues?.groupNumber && (
            <FormField
              control={form.control}
              name="name"
              render={() => (
                <FormItem className="space-y-1">
                  <FormLabel>Código</FormLabel>
                  <FormControl>
                    <div className="rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-600">
                      {defaultValues.groupNumber}
                    </div>
                  </FormControl>
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel>Nombre del Grupo</FormLabel>
                <FormControl>
                  <Input placeholder="Ingrese el nombre del grupo sustituto" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {!hideSubmit && (
          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              loading={isSubmitting}
              className="px-8"
            >
              {isEdit ? 'Guardar' : 'Crear'}
            </Button>
          </div>
        )}
      </form>
    </Form>
  )
}
