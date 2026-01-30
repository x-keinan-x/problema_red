import { validateRut } from '@abstract-cl/rut-ts'
import {
  BeneficiariesRange,
  SocialOrganizationActivityType,
  ApplicantRelationWithOS,
  SocialOrganizationType,
  Region,
  Commune,
} from 'domain-clean/enums'
import { validateChileanPhone } from 'string'
import { z } from 'zod'

export const MAX_NUMBER_OF_INACTIVITY_DAYS = 60

export const editSocialOrganizationRequestFormSchema = z.object({
  id: z.string().min(1, 'ID requerido'),
  socialOrganizationName: z.string().min(1, 'Nombre de fantasía requerido'),
  socialOrganizationRut: z
    .string()
    .min(1, 'RUT requerido')
    .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
  socialOrganizationLegalName: z.string().min(1, 'Razón social requerida'),
  socialOrganizationType: z.nativeEnum(SocialOrganizationType, {
    required_error: 'Tipo de organización requerido',
  }),
  socialOrganizationCommune: z.nativeEnum(Commune, {
    required_error: 'Comuna requerida',
  }),
  socialOrganizationActivityType: z.nativeEnum(SocialOrganizationActivityType).optional(),
  socialOrganizationRegion: z.nativeEnum(Region, {
    required_error: 'Región requerida',
  }),
  beneficiariesRange: z.nativeEnum(BeneficiariesRange, {
    required_error: 'Rango de beneficiarios requerido',
  }),
  operatingCommunes: z.array(z.nativeEnum(Commune)).min(1, 'Al menos una comuna requerida'),

  applicantRut: z
    .string()
    .min(1, 'RUT solicitante requerido')
    .refine((rut) => validateRut(rut), { message: 'RUT solicitante inválido' }),
  applicantName: z.string().min(1, 'Nombres solicitante requeridos'),
  applicantFirstLastName: z.string().min(1, 'Apellido paterno solicitante requerido'),
  applicantSecondLastName: z.string().optional(),
  applicantEmail: z.string().email('Email solicitante inválido'),
  applicantPhone: z.string().optional().refine(
    (value) => !value || validateChileanPhone(value),
    {
      message: 'Teléfono solicitante inválido',
    }
  ),
  applicantRelationWithOS: z.nativeEnum(ApplicantRelationWithOS, {
    required_error: 'Relación con OS requerida',
  }),
  
  legalRepresentativeRut: z
    .string()
    .min(1, 'RUT representante legal requerido')
    .refine((rut) => validateRut(rut), { message: 'RUT representante legal inválido' }),
  legalRepresentativeFirstName: z.string().min(1, 'Nombres representante legal requeridos'),
  legalRepresentativeFatherLastName: z.string().min(1, 'Apellido paterno representante legal requerido'),
  legalRepresentativeMotherLastName: z.string().optional(),
  legalRepresentativeEmail: z.string().email('Email representante legal inválido'),
  legalRepresentativePhone: z.string().optional().refine(
    (value) => !value || validateChileanPhone(value),
    {
      message: 'Teléfono representante legal inválido',
    }
  ),
  inactivityDays: z.number().int().min(1).max(MAX_NUMBER_OF_INACTIVITY_DAYS).nullable().optional(),
})

export type EditSocialOrganizationRequestFormValues = z.infer<typeof editSocialOrganizationRequestFormSchema>
