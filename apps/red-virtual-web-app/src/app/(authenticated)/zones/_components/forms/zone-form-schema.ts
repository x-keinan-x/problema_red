import { z } from 'zod'

export const zoneFormSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
})

export type ZoneFormSchema = z.infer<typeof zoneFormSchema>
