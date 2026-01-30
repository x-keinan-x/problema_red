import { InventoryLocation, InventorySubLocation, UnitOfMeasure } from 'domain-clean/enums'
import { z } from 'zod'

export const createInternalSkuSchema = z.object({
  productId: z
    .string({ required_error: 'El id de producto es requerido' })
    .min(1, { message: 'El id de producto es requerido' }),
  code: z
    .string({ required_error: 'El código es requerido' })
    .min(1, { message: 'El código es requerido' }),
  gloss: z
    .string({ required_error: 'La glosa es requerida' })
    .min(1, { message: 'La glosa es requerida' }),
  certificateGloss: z
    .string({ required_error: 'La glosa de certificado es requerida' })
    .min(1, { message: 'La glosa de certificado es requerida' }),
  volumeWeight: z.coerce.number({ required_error: 'El peso volumen es requerido' }),
  measurementUnit: z.nativeEnum(UnitOfMeasure, {
    required_error: 'La unidad de medida es requerida',
  }),
  seals: z
    .array(
      z.object({
        id: z.string({ required_error: 'El ID del sello es requerido' }),
        name: z.string({ required_error: 'El nombre del sello es requerido' }),
      }),
    )
    .optional(),
  retirementNormDays: z.number().nullable(),
  appliesCenterBasket: z.boolean().optional(),
  appliesNoBasket: z.boolean().optional(),
  appliesCollation: z.boolean().optional(),
  inventoryLocation: z.nativeEnum(InventoryLocation).optional(),
  inventorySubLocation: z.nativeEnum(InventorySubLocation).optional(),
})

export type CreateInternalSkuSchema = z.infer<typeof createInternalSkuSchema>
