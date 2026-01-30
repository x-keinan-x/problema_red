import { z } from 'zod'

export const entryDispatchGuideItemFormSchema = z
  .object({
    offerorSku: z.string().min(1, { message: 'El SKU de oferente es requerido' }),
    itemsGroupId: z.string().optional(),
    requiresSelection: z.boolean(),
    packagingId: z.string().optional(),
    quantity: z.coerce.number().min(1, { message: 'La cantidad debe ser mayor que 0' }),
    unitPrice: z.coerce.number().min(1, { message: 'El precio unitario debe ser mayor que 0' }),
    expirationDate: z.date({
      required_error: 'La fecha de vencimiento es requerida',
      invalid_type_error: 'Formato de fecha inválido',
    }),
  })
  .superRefine((data, ctx) => {
    if (!data.requiresSelection && (!data.packagingId || data.packagingId.trim() === '')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'El embalaje del SKU es requerido',
        path: ['packagingId'],
      })
    }
  })

export type EntryDispatchGuideItemFormSchema = z.infer<typeof entryDispatchGuideItemFormSchema>
