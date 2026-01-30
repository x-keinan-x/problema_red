import { validateRut } from '@abstract-cl/rut-ts'
import {
  OfferorStatus,
  OfferorType,
  DistributionChannel,
  Region,
  Commune,
} from 'domain-clean/enums'
import { z } from 'zod'

export const createOfferorFormSchema = z.object({
  name: z.string().min(1, { message: 'El nombre es requerido' }),
  rut: z
    .string()
    .min(1, { message: 'El RUT es requerido' })
    .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
  legalName: z.string().min(1, { message: 'La razón social es requerida' }),
  type: z.nativeEnum(OfferorType, { errorMap: () => ({ message: 'El tipo es requerido' }) }),
  status: z.nativeEnum(OfferorStatus, { errorMap: () => ({ message: 'El estado es requerido' }) }),
  streetAddress: z.string().min(1, { message: 'La dirección es requerida' }),
  streetNumber: z.string().min(1, { message: 'El número de la calle es requerido' }),
  region: z.nativeEnum(Region, { errorMap: () => ({ message: 'La región es requerida' }) }),
  addressNotes: z.string().optional(),
  commune: z.nativeEnum(Commune, { errorMap: () => ({ message: 'La comuna es requerida' }) }),
  legalRepresentativeName: z
    .string()
    .min(1, { message: 'El nombre del representante legal es requerido' }),
  legalRepresentativeRut: z
    .string()
    .min(1, { message: 'El RUT del representante legal es requerido' }),
  distributionChannels: z
    .array(
      z.nativeEnum(DistributionChannel, {
        errorMap: () => ({ message: 'El canal de distribución es requerido' }),
      }),
    )
    .min(1, { message: 'Debe seleccionar al menos un canal de distribución' }),
  coordLat: z.string().optional(),
  coordLng: z.string().optional(),
})

export type CreateOfferorSchema = z.infer<typeof createOfferorFormSchema>

export const defaultCreateOfferorDataValues: CreateOfferorSchema = {
  name: '',
  rut: '',
  legalName: '',
  type: OfferorType.DONOR,
  status: OfferorStatus.PENDING_APPROVAL,
  streetAddress: '',
  streetNumber: '',
  region: Region.METROPOLITANA_DE_SANTIAGO,
  commune: Commune.SANTIAGO,
  legalRepresentativeName: '',
  legalRepresentativeRut: '',
  distributionChannels: [],
  coordLat: undefined,
  coordLng: undefined,
}
