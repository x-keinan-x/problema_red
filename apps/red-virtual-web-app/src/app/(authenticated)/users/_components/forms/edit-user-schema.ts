import { UserStatus } from 'domain-clean/enums'
import { validateChileanPhone } from 'string'
import { z } from 'zod'

const roleOption = z.object({
  id: z.number(),
  name: z.string(),
})

export const editUserFormSchema = z.object({
  firstName: z.string().min(1, 'Nombre requerido'),
  fatherLastName: z.string().min(1, 'Apellido paterno requerido'),
  motherLastName: z.string().min(1, 'Apellido materno requerido'),
  roles: z.array(roleOption).refine((roles) => roles.length > 0, {
      message: 'Al menos un rol es requerido',
    }),
  phone: z.string().optional().refine(
    (value) => validateChileanPhone(value || ''),
    {
      message: 'Teléfono inválido',
    }
  ),
  status: z.nativeEnum(UserStatus),
})

export type EditUserSchema = z.infer<typeof editUserFormSchema>

export type RoleOption = z.infer<typeof roleOption>

export const defaultEditUserDataValues: EditUserSchema = {
  firstName: '',
  fatherLastName: '',
  motherLastName: '',
  roles: [],
  phone: undefined,
  status: UserStatus.ACTIVE,
}
