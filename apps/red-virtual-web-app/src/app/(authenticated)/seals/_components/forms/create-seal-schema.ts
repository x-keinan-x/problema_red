import { z } from 'zod'

export const createSealFormSchema = z.object({
  gloss: z.string().min(1, { message: 'La glosa es requerida' }),
})

export type CreateSealSchema = z.infer<typeof createSealFormSchema>
