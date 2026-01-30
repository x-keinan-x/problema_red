import { validateRut } from '@abstract-cl/rut-ts'
import {
  ApplicantRelationWithOS,
  Commune,
  Region,
  BeneficiariesRange,
  SocialOrganizationActivityType,
  SocialOrganizationType,
} from 'domain-clean/enums'
import { z } from 'zod'

export const createSocialOrganizationInscriptionRequestFormSchema = z.object({
  hasLegalPersonality: z.boolean(),
  applicantRut: z
    .string()
    .min(1, { message: 'El RUT del solicitante es requerido' })
    .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
  applicantName: z.string().min(1, { message: 'El nombre del solicitante es requerido' }),
  applicantFirstLastName: z
    .string()
    .min(1, { message: 'El apellido paterno del solicitante es requerido' }),
  applicantSecondLastName: z
    .string()
    .min(1, { message: 'El apellido materno del solicitante es requerido' }),
  applicantEmail: z.string().email({ message: 'El email del solicitante no es válido' }),
  applicantPhone: z
    .string()
    .min(1, { message: 'El teléfono del solicitante es requerido' })
    .regex(/^\+569\d{8}$/, {
      message: 'El teléfono debe tener el formato +569 seguido de 8 números',
    }),
  applicantRelationWithOS: z.nativeEnum(ApplicantRelationWithOS, {
    required_error: 'La relación con la Organización Social es requerida',
  }),
  socialOrganizationRut: z
    .string()
    .min(1, { message: 'El RUT de la Organización Social es requerido' }),
  socialOrganizationLegalName: z
    .string()
    .min(1, { message: 'La razón social de la Organización Social es requerida' }),
  socialOrganizationName: z
    .string()
    .min(1, { message: 'El nombre de fantasía de la Organización Social es requerido' }),
  socialOrganizationRegion: z.nativeEnum(Region, {
    required_error: 'La región de la Organización Social es requerida',
  }),
  socialOrganizationCommune: z.nativeEnum(Commune, {
    required_error: 'La comuna de la Organización Social es requerida',
  }),
  socialOrganizationActivityType: z.nativeEnum(SocialOrganizationActivityType, {
    required_error: 'El tipo de actividad de la Organización Social es requerido',
  }),
  socialOrganizationType: z.nativeEnum(SocialOrganizationType, {
    required_error: 'El tipo de Organización Social es requerido',
  }),
  beneficiariesRange: z.nativeEnum(BeneficiariesRange, {
    required_error: 'El rango de beneficiarios de la Organización Social es requerido',
  }),
  operatingCommunes: z.array(
    z.nativeEnum(Commune, {
      required_error: 'Las comunas de operación de la Organización Social son requeridas',
    }),
  ),
  legalRepresentativeRut: z
    .string()
    .min(1, { message: 'El RUT del representante legal es requerido' }),
  legalRepresentativeFirstName: z
    .string()
    .min(1, { message: 'El nombre del representante legal es requerido' }),
  legalRepresentativeFatherLastName: z
    .string()
    .min(1, { message: 'El apellido paterno del representante legal es requerido' }),
  legalRepresentativeMotherLastName: z
    .string()
    .min(1, { message: 'El apellido materno del representante legal es requerido' }),
  legalRepresentativeEmail: z
    .string()
    .email({ message: 'El email del representante legal no es válido' }),
  legalRepresentativePhone: z
    .string()
    .min(1, { message: 'El teléfono del representante legal es requerido' })
    .regex(/^\+569\d{8}$/, {
      message: 'El teléfono debe tener el formato +569 seguido de 8 números',
    }),
})

export type CreateSocialOrganizationInscriptionRequestSchema = z.infer<
  typeof createSocialOrganizationInscriptionRequestFormSchema
>
