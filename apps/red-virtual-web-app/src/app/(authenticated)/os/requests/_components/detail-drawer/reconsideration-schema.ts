import { z } from 'zod'

export const reconsiderationFormSchema = z.object({
  reconsiderationReason: z
    .string()
    .min(1, { message: 'El motivo de reconsideración es requerido' })
})

export type ReconsiderationFormSchema = z.infer<typeof reconsiderationFormSchema>
