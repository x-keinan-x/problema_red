import { z } from 'zod'

export const createSubstituteGroupFormSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
})

export type CreateSubstituteGroupSchema = z.infer<typeof createSubstituteGroupFormSchema>
