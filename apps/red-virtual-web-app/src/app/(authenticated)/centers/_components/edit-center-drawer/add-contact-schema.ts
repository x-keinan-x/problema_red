import { validateRut } from '@abstract-cl/rut-ts'
import { validateChileanPhone } from 'string/formatters/phone'
import { z } from 'zod'

export const addContactFormSchema = z.object({
  rut: z
    .string()
    .min(1, 'RUT requerido')
    .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
  fullName: z.string().min(1, 'Nombre completo requerido'),
  type: z.string().min(1, 'Tipo requerido'),
  role: z.string().min(1, 'Cargo requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional().refine(
    (value) => validateChileanPhone(value || ''),
    {
      message: 'Teléfono inválido',
    }
  ),
  isActive: z.boolean(),
})

export type AddContactFormSchema = z.infer<typeof addContactFormSchema>
