import { z } from 'zod'

export const sublocationFormSchema = z.object({
  name: z.string().min(1, 'Nombre requerido'),
  abbreviation: z.string().min(1, 'Abreviación requerida'),
  isActive: z.boolean(),
})

export type SublocationSchema = z.infer<typeof sublocationFormSchema>
