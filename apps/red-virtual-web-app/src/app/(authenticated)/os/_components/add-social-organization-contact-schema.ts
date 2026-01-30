import { validateRut } from '@abstract-cl/rut-ts'
import { validateChileanPhone } from 'string/formatters/phone'
import { z } from 'zod'

export const addSocialOrganizationContactFormSchema = z.object({
  firstName: z.string().min(1, 'Nombre requerido'),
  fatherLastName: z.string().min(1, 'Apellido paterno requerido'),
  motherLastName: z.string().optional(),
  rut: z
    .string()
    .min(1, 'RUT requerido')
    .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
  type: z.string().min(1, 'Tipo requerido'),
  role: z.string().min(1, 'Cargo requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional().refine(
    (value) => !value || validateChileanPhone(value),
    {
      message: 'Teléfono inválido',
    }
  ),
  isActive: z.boolean(),
})

export type AddSocialOrganizationContactFormSchema = z.infer<typeof addSocialOrganizationContactFormSchema>

export const defaultAddSocialOrganizationContactFormValues: AddSocialOrganizationContactFormSchema = {
  firstName: '',
  fatherLastName: '',
  motherLastName: '',
  rut: '',
  type: '',
  role: '',
  email: '',
  phone: '',
  isActive: true,
}
