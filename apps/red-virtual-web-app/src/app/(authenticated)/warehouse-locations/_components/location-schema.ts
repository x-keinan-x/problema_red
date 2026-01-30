import { z } from 'zod'

export const locationFormSchema = z.object({
  name: z.string().min(1, 'Nombre requerido'),
  abbreviation: z.string().min(1, 'Abreviación requerida'),
  isActive: z.boolean(),
})

export type LocationSchema = z.infer<typeof locationFormSchema>

