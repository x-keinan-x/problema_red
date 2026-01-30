import { UserRepository } from 'database/repositories'

export interface ListUsersByRolesUseCaseParams {
  roles: number[]
}

export const listUsersByRolesUseCase = async (params: ListUsersByRolesUseCaseParams) => {
  const userRepository = new UserRepository()

  const users = await userRepository.listByRoles(params.roles)

  return { users }
}
