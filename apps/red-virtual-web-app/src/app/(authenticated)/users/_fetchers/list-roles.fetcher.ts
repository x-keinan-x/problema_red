import { listRolesUseCase } from 'domain-clean/role/use-cases'

export const listRolesFetcher = async () => {
  const roles = await listRolesUseCase({ orderBy: 'asc' })

  return roles
}
