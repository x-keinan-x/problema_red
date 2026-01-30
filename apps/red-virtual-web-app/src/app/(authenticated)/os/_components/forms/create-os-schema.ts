import { validateRut } from '@abstract-cl/rut-ts'
import {
  SocialOrganizationType,
  SocialOrganizationStatus,
  SocialOrganizationDisabledReason,
  SocialOrganizationResolutionNumber,
  Priority,
  Commune,
  Region,
} from 'domain-clean/enums'
import { z } from 'zod'

export const createOSFormSchema = z
  .object({
    name: z.string().min(1, { message: 'El nombre es requerido' }),
    rut: z
      .string()
      .min(1, { message: 'El RUT es requerido' })
      .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
    legalName: z.string().min(1, { message: 'La razón social es requerida' }),
    addressStreet: z.string().min(1, { message: 'La calle es requerida' }),
    addressNumber: z.string().min(1, { message: 'El número es requerido' }),
    addressNotes: z.string().optional().or(z.literal('')),
    commune: z.nativeEnum(Commune, {
      required_error: 'La comuna es requerida',
    }),
    region: z.nativeEnum(Region, {
      required_error: 'La región es requerida',
    }),
    activity: z.string().min(1, { message: 'El giro es requerido' }),
    type: z.nativeEnum(SocialOrganizationType, {
      required_error: 'El tipo es requerido',
    }),
    descriptionId: z.string().optional(),
    status: z.nativeEnum(SocialOrganizationStatus, {
      required_error: 'El estado es requerido',
    }),
    disabledReason: z.nativeEnum(SocialOrganizationDisabledReason).optional(),
    resolutionNumber: z.nativeEnum(SocialOrganizationResolutionNumber, {
      required_error: 'El número de resolución es requerido',
    }),
    priority: z.nativeEnum(Priority, {
      required_error: 'La prioridad es requerida',
    }),
    resolutionDate: z.date().optional(),
    inclusionDate: z.date().optional(),
    coordLat: z.string().optional(),
    coordLng: z.string().optional(),
    hasLegalPersonality: z.boolean().optional(),
    legalRepresentativeName: z.string().optional(),
    legalRepresentativeRUT: z.string().optional(),
    legalRepresentativeEmail: z.string().email().optional().or(z.literal('')),
  })
  .refine(
    (data) => {
      if (data.status === SocialOrganizationStatus.DISABLED && !data.disabledReason) {
        return false
      }

      return true
    },
    {
      message: 'El motivo de inactividad es requerido cuando el estado es No Habilitada',
      path: ['disabledReason'],
    },
  )
  .refine(
    (data) => data.type === SocialOrganizationType.SOCIAL_PANTRY || !!data.descriptionId,
    {
      message: 'La descripción es requerida para este tipo de organización',
      path: ['descriptionId'],
    },
  )
  .refine(
    (data) => !data.hasLegalPersonality || !!data.legalRepresentativeName,
    {
      message: 'El nombre del representante legal es requerido',
      path: ['legalRepresentativeName'],
    },
  )
  .refine(
    (data) => !data.hasLegalPersonality || !!data.legalRepresentativeRUT,
    {
      message: 'El RUT del representante legal es requerido',
      path: ['legalRepresentativeRUT'],
    },
  )
  .refine(
    (data) => !data.hasLegalPersonality || !data.legalRepresentativeRUT || validateRut(data.legalRepresentativeRUT),
    {
      message: 'RUT del representante legal inválido',
      path: ['legalRepresentativeRUT'],
    },
  )
  .refine(
    (data) => !data.hasLegalPersonality || !!data.legalRepresentativeEmail,
    {
      message: 'El email del representante legal es requerido',
      path: ['legalRepresentativeEmail'],
    },
  )

export type CreateOSSchema = z.infer<typeof createOSFormSchema>

export const defaultCreateOSDataValues: CreateOSSchema = {
  name: '',
  rut: '',
  legalName: '',
  addressStreet: '',
  addressNumber: '',
  addressNotes: '',
  commune: Commune.SANTIAGO,
  region: Region.METROPOLITANA_DE_SANTIAGO,
  activity: '',
  type: SocialOrganizationType.NORMAL,
  descriptionId: '',
  status: SocialOrganizationStatus.ENABLED,
  disabledReason: undefined,
  resolutionNumber: SocialOrganizationResolutionNumber.NUMBER_151,
  priority: Priority.NORMAL,
  resolutionDate: undefined,
  inclusionDate: undefined,
  coordLat: '',
  coordLng: '',
  hasLegalPersonality: undefined,
  legalRepresentativeName: '',
  legalRepresentativeRUT: '',
  legalRepresentativeEmail: '',
}
