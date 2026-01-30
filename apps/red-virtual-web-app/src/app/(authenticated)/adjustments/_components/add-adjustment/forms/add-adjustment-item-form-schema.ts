import { z } from 'zod'

export const addAdjustmentItemFormSchema = z.object({
  quantity: z.coerce
    .number({ invalid_type_error: 'Debe ser un número' })
    .min(1, { message: 'La cantidad debe ser mayor que 0' }),
  reasonId: z.string().min(1, { message: 'La razón es requerida' }),
  reasonLabel: z.string().nullable(),
  observation: z.string().nullable(),
})

export type AddAdjustmentItemFormSchema = z.infer<typeof addAdjustmentItemFormSchema>
