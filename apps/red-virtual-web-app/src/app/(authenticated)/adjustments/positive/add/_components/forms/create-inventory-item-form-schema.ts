import { z } from 'zod'

export const inventoryItemFormSchema = z.object({
  offerorId: z.string().min(1, { message: 'El oferente es requerido' }),
  entryDispatchGuideNumber: z.coerce
    .number()
    .min(1, { message: 'La cantidad debe ser mayor que 0' }),
  offerorSku: z.string().min(1, { message: 'El SKU de oferente es requerido' }),
  itemsGroupId: z.string().optional(),
  requiresSelection: z.boolean(),
  packagingId: z.string().min(1, { message: 'El embalaje del SKU es requerido' }),
  unitPrice: z.coerce.number().min(1, { message: 'El precio unitario debe ser mayor que 0' }),
  expirationDate: z.date({
    required_error: 'La fecha de vencimiento es requerida',
    invalid_type_error: 'Formato de fecha inválido',
  }),
  adjustmentQuantity: z.coerce
    .number({ invalid_type_error: 'Debe ser un número' })
    .min(1, { message: 'La cantidad debe ser mayor que 0' }),
  reasonId: z.string().min(1, { message: 'La razón es requerida' }),
  observation: z.string().optional(),
})

export type InventoryItemFormSchema = z.infer<typeof inventoryItemFormSchema>
