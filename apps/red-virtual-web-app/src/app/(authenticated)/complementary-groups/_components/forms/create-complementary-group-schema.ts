import { z } from 'zod'

export const createComplementaryGroupFormSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
})

export type CreateComplementaryGroupSchema = z.infer<typeof createComplementaryGroupFormSchema>
