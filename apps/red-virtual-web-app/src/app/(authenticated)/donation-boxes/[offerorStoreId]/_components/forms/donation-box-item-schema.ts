import { z } from 'zod'

export const donationBoxItemFormSchema = z.object({
  offerorSku: z.string().min(1, { message: 'El SKU de oferente es requerido' }),
  expirationDate: z.date({
    required_error: 'La fecha de vencimiento es requerida',
    invalid_type_error: 'Formato de fecha inválido',
  }),
  quantity: z.coerce.number().min(1, { message: 'La cantidad debe ser mayor que 0' }),
  unitPrice: z.coerce.number().min(1, { message: 'El precio unitario debe ser mayor que 0' }),
  ownCorrelative: z.boolean().optional(),
})

export type DonationBoxItemFormSchema = z.infer<typeof donationBoxItemFormSchema>
