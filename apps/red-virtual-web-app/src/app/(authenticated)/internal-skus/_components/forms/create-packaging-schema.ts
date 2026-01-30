import { PackagingUnitMeasure } from 'domain-clean/enums'
import { z } from 'zod'

export const createPackagingSchema = z.object({
  unitMeasure: z.nativeEnum(PackagingUnitMeasure, {
    required_error: 'La unidad de medida es requerida',
  }),
  description: z
    .string({ required_error: 'La descripción es requerida' })
    .min(1, { message: 'La descripción es requerida' }),
  quantity: z.coerce
    .number({ invalid_type_error: 'Debe ser un número' })
    .min(1, { message: 'La cantidad debe ser mayor que 0' }),
  divisible: z.coerce
    .number({ invalid_type_error: 'Debe ser un número' })
    .min(1, { message: 'El divisible debe ser mayor que 0' }),
})

export type CreatePackagingSchema = z.infer<typeof createPackagingSchema>
