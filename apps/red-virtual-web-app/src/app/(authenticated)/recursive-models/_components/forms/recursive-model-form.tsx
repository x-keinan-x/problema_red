'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { RecursiveModelInput } from 'database/schema'
import { useRouter } from 'next/navigation'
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
  Switch,
  MultiSelect,
} from 'ui'

import {
  prioritiesAsOptions,
  priorityOptionsMap,
} from '../../_utils/priority-options-for-multi-select'
import {
  createRecursiveModelFormSchema,
  CreateRecursiveModelSchema,
} from './create-recursive-model-form-schema'

export interface RecursiveModelFormProps {
  defaultValues?: Partial<CreateRecursiveModelSchema> & { id?: string }
  handleOnSubmit: (
    input: RecursiveModelInput & { id?: string },
  ) => Promise<{ success: boolean; message: string }>
  onOpenChange?: (open: boolean) => void
  isEdit?: boolean
}

export const RecursiveModelForm = ({
  defaultValues,
  handleOnSubmit,
  onOpenChange,
  isEdit = false,
}: RecursiveModelFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { showError, showSuccess } = useAlertContext()

  const router = useRouter()

  const form = useForm<CreateRecursiveModelSchema>({
    resolver: zodResolver(createRecursiveModelFormSchema),
    defaultValues: {
      ...defaultValues,
      priorities: [],
      isDefault: false,
      isActive: false,
    },
  })

  const onSubmit: SubmitHandler<CreateRecursiveModelSchema> = async (data) => {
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
      router.refresh()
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
          {Object.keys(form.formState.errors).length > 0 && (
            <pre className="text-sm text-red-500">
              {JSON.stringify(form.formState.errors, null, 2)}
            </pre>
          )}
          <Card>
            <CardContent>
              <div className="grid grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Nombre</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Nombre" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Descripción</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Descripción" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="priorities"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prioridades</FormLabel>
                      <MultiSelect
                        options={prioritiesAsOptions}
                        value={(field.value ?? []).map(
                          (priority) => priorityOptionsMap.get(priority)!,
                        )}
                        onChange={(options) => {
                          field.onChange(options.map((o) => o.id))
                        }}
                        placeholder="Seleccionar sellos correspondientes"
                        getOptionLabel={(option) => option.name}
                        getOptionValue={(option) => option.id}
                        buttonIconClassName="ml-[340px]"
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="isDefault"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2">
                      <div className="flex flex-col gap-3">
                        <FormLabel>Por defecto</FormLabel>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="isActive"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2">
                      <div className="flex flex-col gap-3">
                        <FormLabel>Vigencia</FormLabel>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </div>
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>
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
