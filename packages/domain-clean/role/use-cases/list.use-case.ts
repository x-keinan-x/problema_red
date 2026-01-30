import { RoleRepository } from 'database/repositories'

interface ListRolesUseCaseParams {
  ids?: number[]
  orderBy?: 'asc' | 'desc'
}

export const listRolesUseCase = async (params: ListRolesUseCaseParams) => {
  const roleRepository = new RoleRepository()

  const roles = await roleRepository.list(params)

  return roles
}
