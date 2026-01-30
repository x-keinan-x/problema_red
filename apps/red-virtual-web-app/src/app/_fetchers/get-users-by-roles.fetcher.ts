import {
  listUsersByRolesUseCase,
  ListUsersByRolesUseCaseParams,
} from 'domain-clean/user/use-cases/list-by-roles.use-case'

export const getUsersByRolesFetcher = async (params: ListUsersByRolesUseCaseParams) => {
  try {
    const { users } = await listUsersByRolesUseCase(params)

    return users
  } catch {
    return []
  }
}
