import { z } from 'zod'

export const editInternalSkuRecoveryRateFormSchema = z.object({
  id: z.string().uuid(),
  recoveryRate: z.coerce
    .number({
      required_error: 'La tasa de recuperación es requerida',
      invalid_type_error: 'La tasa de recuperación debe ser un número',
    })
    .positive({ message: 'Debe ser un número positivo' })
    .or(z.null()),
  recoveryRateDeletedReason: z
    .string()
    .min(1, { message: 'Debe proporcionar el motivo de cambio' }),
})

export type EditInternalSkuRecoveryRateSchema = z.infer<
  typeof editInternalSkuRecoveryRateFormSchema
>
