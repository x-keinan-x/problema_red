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
  useAlertContext,
  Button,
  CardContent,
  Card,
  Switch,
  NumericInput,
  Textarea,
  CardHeader,
  H2,
  Separator,
  ConfirmDeleteDialog,
} from 'ui'

import { updateInternalSkuTRAction } from '../../_actions/update-internal-sku-tr.action'
import { RecoveryRateColumns } from '../recovery-rate-list.columns'
import {
  editInternalSkuRecoveryRateFormSchema,
  EditInternalSkuRecoveryRateSchema,
} from './edit-internal-sku-recovery-rate-schema'

export interface EditInternalSkuRecoveryRateFormProps {
  defaultValues?: Partial<RecoveryRateColumns>
  onOpenChange?: (open: boolean) => void
}

export const EditRecoveryRateForm = ({
  defaultValues,
  onOpenChange,
}: EditInternalSkuRecoveryRateFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [pendingData, setPendingData] = useState<EditInternalSkuRecoveryRateSchema | null>(null)

  const { showError, showSuccess } = useAlertContext()
  const queryClient = useQueryClient()

  const form = useForm<EditInternalSkuRecoveryRateSchema>({
    resolver: zodResolver(editInternalSkuRecoveryRateFormSchema),
    defaultValues: {
      ...defaultValues,
    },
  })

  const submitConfirmed = async (data: EditInternalSkuRecoveryRateSchema) => {
    setIsSubmitting(true)
    try {
      const { success, message } = await updateInternalSkuTRAction(
        data,
        defaultValues?.certificateGloss,
      )

      if (!success) {
        showError(message)

        return
      }
      showSuccess('Tasa de recuperación actualizada exitosamente')
      onOpenChange?.(false)
      queryClient.invalidateQueries({ queryKey: ['recovery-rate-stats'] })
    } finally {
      setIsSubmitting(false)
    }
  }

  const onSubmit: SubmitHandler<EditInternalSkuRecoveryRateSchema> = async (data) => {
    setPendingData(data)
  }

  const handleConfirm = async () => {
    if (pendingData) {
      await submitConfirmed(pendingData)
    }
    setPendingData(null)
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <div className="flex flex-col gap-4">
              <CardHeader className="p-0">
                <H2 className="text-base font-semibold">Información</H2>
              </CardHeader>
              <Separator />
            </div>
            <CardContent className="pb-5">
              <div className="grid grid-cols-2 gap-5">
                <FormItem className="space-y-1">
                  <FormLabel>SKU</FormLabel>
                  <FormControl>
                    <div className="flex h-10 items-center px-3 text-sm text-foreground">
                      {defaultValues?.displayId ?? '-'}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>

                <FormItem className="space-y-1">
                  <FormLabel>Nombre del producto</FormLabel>
                  <FormControl>
                    <div className="flex h-10 items-center px-3 text-sm text-foreground">
                      {defaultValues?.productName ?? '-'}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>

                <FormItem className="space-y-1">
                  <FormLabel>Tipo de familia</FormLabel>
                  <FormControl>
                    <div className="flex h-10 items-center px-3 text-sm text-foreground">
                      {defaultValues?.isFood ? 'Alimento' : 'No alimento'}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>

                <FormItem className="space-y-1">
                  <FormLabel>Familia</FormLabel>
                  <FormControl>
                    <div className="flex h-10 items-center px-3 text-sm text-foreground">
                      {defaultValues?.familyName ?? '-'}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>

                <FormField
                  control={form.control}
                  name="recoveryRate"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel>Tasa de recuperación ($)</FormLabel>
                      <FormControl>
                        <NumericInput
                          {...field}
                          placeholder="Tasa de recuperación del producto"
                          onValueChange={(values) => field.onChange(values.floatValue)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormItem className="space-y-1">
                  <FormLabel>Excepción</FormLabel>
                  <FormControl>
                    <div className="flex pl-3 pt-1">
                      <Switch checked={defaultValues?.isException} disabled aria-readonly="true" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>

                <FormField
                  control={form.control}
                  name="recoveryRateDeletedReason"
                  render={({ field }) => (
                    <FormItem className="col-span-2 space-y-1">
                      <FormLabel>Motivo de Cambio</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          defaultValue={defaultValues?.recoveryRateDeletedReason}
                          className="flex h-20 w-full"
                          placeholder="Motivo de cambio de la tasa de recuperación del SKU"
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
              className="px-8"
            >
              Guardar cambios
            </Button>
          </div>

          <ConfirmDeleteDialog
            onConfirm={handleConfirm}
            open={!!pendingData}
            onOpenChange={() => setPendingData(null)}
            title="¿Confirmar actualización?"
            description="Esta acción modificará la tasa de recuperación del SKU."
            confirmButtonText="Actualizar"
            deletedReasonInput={false}
          />
        </form>
      </Form>
    </>
  )
}
