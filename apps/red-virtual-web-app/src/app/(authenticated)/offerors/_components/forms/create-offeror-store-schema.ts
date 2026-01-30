import { Region, Commune, OfferorStoreStatus } from 'domain-clean/enums'
import { z } from 'zod'

export const createOfferorStoreFormSchema = z.object({
  name: z.string().min(1, { message: 'El nombre es requerido' }),
  offerorId: z.string().min(1, { message: 'El ID del oferente es requerido' }),
  addressStreet: z.string().min(1, { message: 'La calle es requerida' }),
  addressNumber: z.string().min(1, { message: 'El número de dirección es requerido' }),
  addressNotes: z.string().optional().nullable(),
  commune: z
    .nativeEnum(Commune, { errorMap: () => ({ message: 'La comuna es requerida' }) })
    .nullable(),
  region: z
    .nativeEnum(Region, { errorMap: () => ({ message: 'La región es requerida' }) })
    .nullable(),
  internalCode: z.coerce
    .number({ invalid_type_error: 'Debe ser un número' })
    .min(1, { message: 'La cantidad debe ser mayor que 0' }),
  status: z.nativeEnum(OfferorStoreStatus, {
    errorMap: () => ({ message: 'El estado es requerido' }),
  }),
  retirementSchedule: z.string().optional().nullable(),
  retirementNotes: z.string().optional().nullable(),
  coordLat: z.string().optional().nullable(),
  coordLng: z.string().optional().nullable(),
})

export type CreateOfferorStoreSchema = z.infer<typeof createOfferorStoreFormSchema>
