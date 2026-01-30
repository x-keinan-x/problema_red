import { z } from 'zod'

export const adjustRequiresSelectionItemFormSchema = z.object({
  quantity: z.coerce.number().min(1, { message: 'La cantidad debe ser mayor que 0' }),
  inventoryAdjustmentReasonId: z.string().min(1, { message: 'La razón es requerida' }),
  observation: z.string().nullable(),
})

export type AdjustRequiresSelectionItemFormSchema = z.infer<
  typeof adjustRequiresSelectionItemFormSchema
>
