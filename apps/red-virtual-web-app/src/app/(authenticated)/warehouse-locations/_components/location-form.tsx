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

import { createLocationAction } from '../_actions/create-location.action'
import { updateLocationAction } from '../_actions/update-location.action'
import { LocationSchema, locationFormSchema } from './location-schema'

interface LocationFormProps {
  onSuccess?: () => void
  defaultValues?: LocationSchema & { id?: string }
  isEdit?: boolean
}

export const LocationForm = ({ onSuccess, defaultValues, isEdit = false }: LocationFormProps) => {
  const { showError, showSuccess } = useAlertContext()
  const [isPending, startTransition] = useTransition()

  const form = useForm<LocationSchema>({
    resolver: zodResolver(locationFormSchema),
    defaultValues: defaultValues || {
      isActive: true,
    },
  })

  const onSubmit = async (data: LocationSchema) => {
    startTransition(async () => {
      if (isEdit && defaultValues?.id) {
        const result = await updateLocationAction({
          id: defaultValues.id,
          ...data,
        })

        if (result.success) {
          showSuccess('Ubicación actualizada', result.message)
          onSuccess?.()
        } else {
          showError('Error al actualizar ubicación', result.message)
        }
      } else {
        const result = await createLocationAction(data)

        if (result.success) {
          showSuccess('Ubicación creada', result.message)
          onSuccess?.()
          form.reset()
        } else {
          showError('Error al crear ubicación', result.message)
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

              <div className="flex justify-end pt-2">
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

