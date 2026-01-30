import { validateRut } from '@abstract-cl/rut-ts'
import { UserStatus } from 'domain-clean/enums'
import { validateChileanPhone } from 'string'
import { z } from 'zod'

export const roleOption = z.object({
  id: z.number(),
  name: z.string(),
})

export const createUserFormSchema = z.object({
  firstName: z.string().min(1, 'Nombre requerido'),
  fatherLastName: z.string().min(1, 'Apellido paterno requerido'),
  motherLastName: z.string().min(1, 'Apellido materno requerido'),
  rut: z
    .string()
    .min(1, 'RUT requerido')
    .refine((rut) => validateRut(rut), { message: 'RUT inválido' }),
  email: z.string().email('Email inválido'),
  phone: z
    .string()
    .optional()
    .refine((value) => !value || validateChileanPhone(value), {
      message: 'Teléfono inválido',
    }),
  roles: z.array(roleOption).refine((roles) => roles.length > 0, {
    message: 'Al menos un rol es requerido',
  }),
  status: z.nativeEnum(UserStatus).optional(),
})

export type CreateUserSchema = z.infer<typeof createUserFormSchema>

export type RoleOption = z.infer<typeof roleOption>

export const defaultUserValues: CreateUserSchema = {
  firstName: '',
  fatherLastName: '',
  motherLastName: '',
  rut: '',
  email: '',
  phone: '',
  roles: [],
  status: undefined,
}
