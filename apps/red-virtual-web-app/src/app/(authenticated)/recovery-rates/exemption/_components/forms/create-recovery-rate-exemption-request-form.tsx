'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { DispatchGuideType } from 'domain-clean/enums'
import React, { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  useAlertContext,
  Button,
  CardContent,
  Card,
  Textarea,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'ui'

import { createEntryRecoveryRateExemptionRequestAction } from '../../_actions/create-entry-recovery-rate-exemption-request.action'
import { createExitRecoveryRateExemptionRequestAction } from '../../_actions/create-exit-recovery-rate-exemption-request.action'
import {
  CreateRecoveryRateExemptionRequestSchema,
  createRecoveryRateExemptionRequestFormSchema,
} from './create-recovery-rate-exemption-request-schema'

export interface CreateRecoveryRateExemptionRequestFormProps {
  onOpenChange?: (open: boolean) => void
}

export const CreateRecoveryRateExemptionRequestForm = ({
  onOpenChange,
}: CreateRecoveryRateExemptionRequestFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { showError, showSuccess } = useAlertContext()

  const form = useForm<CreateRecoveryRateExemptionRequestSchema>({
    resolver: zodResolver(createRecoveryRateExemptionRequestFormSchema),
  })

  const onSubmit: SubmitHandler<CreateRecoveryRateExemptionRequestSchema> = async (data) => {
    setIsSubmitting(true)
    try {
      const { success, message } = data.guideType === DispatchGuideType.ENTRY
        ? await createEntryRecoveryRateExemptionRequestAction({ guideNumber: data.guideNumber, reason: data.reason })
        : await createExitRecoveryRateExemptionRequestAction({ guideNumber: data.guideNumber, reason: data.reason })

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Solicitud de excepción de tasa de recuperación creada exitosamente')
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
            <CardContent className="pb-5">
              <div className="grid grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="guideType"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Tipo de guía</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccionar tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="entry">Guía de entrada</SelectItem>
                          <SelectItem value="exit">Guía de salida</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="guideNumber"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Número de guía</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Número de guía"
                          disabled={
                            form.watch('guideType') !== DispatchGuideType.ENTRY &&
                            form.watch('guideType') !== DispatchGuideType.EXIT
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="reason"
                  render={({ field }) => (
                    <FormItem className="col-span-2 space-y-1">
                      <FormLabel>Motivo de la excepción</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          className="flex h-20 w-full"
                          placeholder="Motivo de la excepción"
                        />
                      </FormControl>
                      <FormMessage />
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
            >
              Crear Solicitud
            </Button>
          </div>
        </form>
      </Form>
    </>
  )
}
