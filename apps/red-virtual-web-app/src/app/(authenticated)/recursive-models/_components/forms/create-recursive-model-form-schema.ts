import { Priority } from 'domain-clean/enums'
import { z } from 'zod'

export const createRecursiveModelFormSchema = z.object({
  name: z.string().min(1, { message: 'El nombre es requerido' }),
  description: z.string().min(1, { message: 'La descripción es requerida' }),
  isDefault: z.boolean(),
  isActive: z.boolean(),
  priorities: z.array(z.nativeEnum(Priority)),
})

export type CreateRecursiveModelSchema = z.infer<typeof createRecursiveModelFormSchema>
