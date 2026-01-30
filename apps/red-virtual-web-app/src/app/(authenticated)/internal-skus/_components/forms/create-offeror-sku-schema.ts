import { z } from 'zod'

export const createOfferorSkuFormSchema = z.object({
  code: z.string().min(1, { message: 'El código es requerido' }),
  internalSkuId: z.string().min(1, { message: 'El SKU interno es requerido' }),
  offerorId: z.string().min(1, { message: 'El oferente es requerido' }),
})

export type CreateOfferorSkuSchema = z.infer<typeof createOfferorSkuFormSchema>
