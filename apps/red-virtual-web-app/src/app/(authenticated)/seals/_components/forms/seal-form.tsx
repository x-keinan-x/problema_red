'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CreateSealUseCaseParams } from 'domain-clean/seal/use-cases/create.use-case'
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
  CardContent,
  Card,
} from 'ui'

import { createSealFormSchema, CreateSealSchema } from './create-seal-schema'

export interface SealFormProps {
  defaultValues?: Partial<CreateSealSchema> & { id?: string }
  handleOnSubmit: (
    input: CreateSealUseCaseParams & { id?: string },
  ) => Promise<{ success: boolean; message: string }>
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
}

export const SealForm = ({
  defaultValues,
  handleOnSubmit,
  onOpenChange,
  isEdit = false,
}: SealFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const form = useForm<CreateSealSchema>({
    resolver: zodResolver(createSealFormSchema),
    defaultValues: {
      ...defaultValues,
    },
  })

  const onSubmit: SubmitHandler<CreateSealSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const { success, message } = await handleOnSubmit({
        ...data,
        ...(isEdit && { id: defaultValues?.id }),
      })

      if (!success) {
        showError(message)

        return
      }
      showSuccess(isEdit ? 'Sello actualizado exitosamente' : 'Sello creado exitosamente')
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
              <div className="grid grid-cols-2 gap-5">
                {isEdit && (
                  <FormItem className="space-y-1">
                    <FormLabel>Código</FormLabel>
                    <FormControl>
                      <Input value={defaultValues?.id} disabled readOnly />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
                <FormField
                  control={form.control}
                  name="gloss"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Glosa</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Glosa del sello" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {Object.keys(form.formState.errors).length > 0 && (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3">
              <p className="text-center text-sm font-medium text-red-600">
                Falta completar {Object.keys(form.formState.errors).length} campo(s) requerido(s)
              </p>
            </div>
          )}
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
        </form>
      </Form>
    </>
  )
}
