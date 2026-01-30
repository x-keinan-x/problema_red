import { z } from 'zod'

export const createRecursiveModelDetailFormSchema = z.object({
  distance: z.coerce.number().positive(),
  notify: z.boolean().optional(),
})

export type CreateRecursiveModelDetailSchema = z.infer<typeof createRecursiveModelDetailFormSchema>
