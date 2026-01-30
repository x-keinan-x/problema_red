'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import React, { useTransition } from 'react'
import { useForm } from 'react-hook-form'

import {
  Input,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Button,
  useAlertContext,
  Switch,
  Card,
  CardContent,
} from 'ui'

import { createSublocationAction } from '../_actions/create-sublocation.action'
import { updateSublocationAction } from '../_actions/update-sublocation.action'
import { SublocationSchema, sublocationFormSchema } from './sublocation-schema'

interface SublocationFormProps {
  onSuccess?: () => void
  onCancel?: () => void
  defaultValues?: SublocationSchema & { id?: string }
  isEdit?: boolean
  warehouseLocationId?: string
}

export const SublocationForm = ({ 
  onSuccess, 
  onCancel,
  defaultValues, 
  isEdit = false,
  warehouseLocationId,
}: SublocationFormProps) => {
  const { showError, showSuccess } = useAlertContext()
  const [isPending, startTransition] = useTransition()

  const form = useForm<SublocationSchema>({
    resolver: zodResolver(sublocationFormSchema),
    defaultValues: defaultValues || {
      isActive: true,
    },
  })

  const onSubmit = async (data: SublocationSchema) => {
    startTransition(async () => {
      if (isEdit && defaultValues?.id) {
        const result = await updateSublocationAction({
          id: defaultValues.id,
          ...data,
        })

        if (result.success) {
          showSuccess('Sububicación actualizada', result.message)
          onSuccess?.()
        } else {
          showError('Error al actualizar sububicación', result.message)
        }
      } else {
        const result = await createSublocationAction({
          ...data,
          warehouseLocationId,
        })

        if (result.success) {
          showSuccess('Sububicación creada', result.message)
          onSuccess?.()
          form.reset()
        } else {
          showError('Error al crear sububicación', result.message)
        }
      }
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card className="gap-5 p-5">
            <CardContent className="space-y-5">
              <div className="flex gap-11">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="flex-1">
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
                  name="abbreviation"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>Abreviación</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Abreviación" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div>
                <FormField
                  control={form.control}
                  name="isActive"
                  render={({ field }) => (
                    <FormItem className="flex flex-col gap-3">
                      <FormLabel>Vigente</FormLabel>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button 
                  type="button" 
                  variant="secondary" 
                  onClick={onCancel}
                  disabled={isPending}
                >
                  Cancelar
                </Button>
                <Button type="submit" disabled={isPending} loading={isPending} variant="primary">
                  {isEdit ? 'Guardar cambios' : 'Crear'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  )
}
