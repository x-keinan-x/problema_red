import { dbClient } from 'database'
import { Permission } from 'domain-clean/enums'
import { Role as RoleEntity } from 'domain-clean/role/role.entity'

import { Role } from '../schema'

export const buildRole = (data: Role): RoleEntity => {
  return new RoleEntity({ ...data, permissions: data.permissions as Permission[] })
}

export class RoleRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async list(params?: { ids?: number[]; orderBy?: 'asc' | 'desc' }): Promise<RoleEntity[]> {
    const roles = await this._context.query.roleTable.findMany({
      where: params?.ids ? (roles, { inArray }) => inArray(roles.id, params.ids!) : undefined,
      orderBy: params?.orderBy
        ? (roles, { asc, desc }) => (params.orderBy === 'asc' ? asc(roles.name) : desc(roles.name))
        : undefined,
    })

    return roles.map(buildRole)
  }
}
