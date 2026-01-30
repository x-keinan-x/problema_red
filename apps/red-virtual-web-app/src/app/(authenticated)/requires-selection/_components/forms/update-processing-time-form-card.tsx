'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { combineDateAndTimeToDatetime } from 'dates'
import { CirclePause, CirclePlay } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { updateRequiresSelectionItemAction } from 'src/app/(authenticated)/entry-dispatch-guides/_actions/update-requires-selection-item.action'

import {
  Form,
  Card,
  CardContent,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
  Button,
  useAlertContext,
  DatePickerOrText,
  TimeInput,
  H2,
} from 'ui'

import {
  updateProcessingTimeFormSchema,
  UpdateProcessingTimeFormSchema,
} from './update-processing-time-form-schema'

interface UpdateProcessingTimeFormProps {
  requiresSelectionItemId?: string
  onOpenChange?: (open: boolean) => void
  defaultValues?: Partial<UpdateProcessingTimeFormSchema>
}

export function UpdateProcessingTimeFormCard({
  requiresSelectionItemId,
  onOpenChange,
  defaultValues,
}: UpdateProcessingTimeFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const queryClient = useQueryClient()

  const { showError, showSuccess } = useAlertContext()

  const onSubmit: SubmitHandler<UpdateProcessingTimeFormSchema> = async (data) => {
    try {
      if (!requiresSelectionItemId) throw new Error('Requires selection item id is required')
      setIsSubmitting(true)

      let processStartDatetime = undefined
      let processFinishDatetime = undefined

      if (data.processStartDate && data.processStartTime) {
        processStartDatetime = combineDateAndTimeToDatetime(
          data.processStartDate,
          data.processStartTime,
        )
      }

      if (data.processFinishDate && data.processFinishTime) {
        processFinishDatetime = combineDateAndTimeToDatetime(
          data.processFinishDate,
          data.processFinishTime,
        )
      }

      const result = await updateRequiresSelectionItemAction({
        id: requiresSelectionItemId,
        processStartDatetime,
        processFinishDatetime,
      })

      if (result.success) {
        showSuccess('Ítem creado correctamente en inventario')
        queryClient.invalidateQueries({ queryKey: ['get-requires-selection-item-by-id'] })
        onOpenChange?.(false)
      } else {
        showError(result.message)
      }
    } catch {
      showError('Error al crear el ítem en inventario')
    } finally {
      setIsSubmitting(false)
    }
  }
  const form = useForm<UpdateProcessingTimeFormSchema>({
    resolver: zodResolver(updateProcessingTimeFormSchema),
    defaultValues,
  })

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues)
    }
  }, [defaultValues, form])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="gap-5 p-5">
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="flex flex-row items-center gap-2.5">
                <CirclePlay size={20} />
                <H2 className="text-lg font-semibold">Inicio procesamiento</H2>
              </div>
              <div className="grid grid-cols-2 gap-40 px-5">
                <FormField
                  control={form.control}
                  name="processStartDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha de inicio</FormLabel>
                      <FormControl>
                        <DatePickerOrText
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="Seleccionar fecha"
                          isEditable={true}
                          dateFormat="dd-MM-yyyy"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="processStartTime"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Hora de inicio</FormLabel>
                      <FormControl>
                        <TimeInput {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-row items-center gap-2.5">
                <CirclePause size={20} />
                <H2 className="text-lg font-semibold">Fin procesamiento</H2>
              </div>
              <div className="grid grid-cols-2 gap-40 px-5">
                <FormField
                  control={form.control}
                  name="processFinishDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha de finalización</FormLabel>
                      <FormControl>
                        <DatePickerOrText
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="Seleccionar fecha"
                          isEditable={true}
                          dateFormat="dd-MM-yyyy"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="processFinishTime"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Hora de finalización</FormLabel>
                      <FormControl>
                        <TimeInput {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end px-5">
          <div className="flex flex-row gap-3">
            <Button
              type="button"
              variant="secondary"
              disabled={isSubmitting}
              onClick={() => onOpenChange?.(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" variant="primary" loading={isSubmitting} disabled={isSubmitting}>
              Guardar
            </Button>
          </div>
        </div>
      </form>
    </Form>
  )
}
