import { UserStatus } from 'domain-clean/enums'
import { centerRoles } from 'domain-clean/role/role-mapping'
import {
  createUserFormSchema,
  CreateUserSchema,
  defaultUserValues,
} from 'src/app/(authenticated)/users/_components/forms/create-user-schema'

export const addUserFormSchema = createUserFormSchema

export type AddUserFormSchema = CreateUserSchema

export const defaultUserFormValues: AddUserFormSchema = {
  ...defaultUserValues,
  status: UserStatus.ACTIVE,
}

export { centerRoles }
