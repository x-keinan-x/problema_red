import { z } from 'zod'

export const moveSkuFormSchema = z.object({
  toLocationId: z.string().min(1, 'Ubicación requerida'),
  toSublocationId: z.string().min(1, 'Sububicación requerida'),
})

export type MoveSkuSchema = z.infer<typeof moveSkuFormSchema>
