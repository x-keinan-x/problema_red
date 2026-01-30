import { validateRut } from '@abstract-cl/rut-ts'
import { z } from 'zod'

export const CreateOfferorTokenByRutSchema = z
  .object({
    RUTEmpresa: z
      .string()
      .min(1)
      .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
  })
  .strict()

export type CreateOfferorTokenByRutInput = z.infer<typeof CreateOfferorTokenByRutSchema>
