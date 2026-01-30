'use server'

import { Permission, UserStatus } from 'domain-clean/enums'
import { checkUnreadNotificationsUseCase } from 'domain-clean/notification'
import { listRolesUseCase } from 'domain-clean/role/use-cases'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export interface CurrentUserData {
  email: string
  name: string
  id: string
  status: UserStatus
  roles: {
    id: number
    name: string
  }[]
  permissions: Permission[]
}

export async function getCurrentUserFetcher() {
  try {
    const user = await getCurrentUserUseCase()
    const roles = await listRolesUseCase({ ids: user.roles })
    const hasUnreadNotifications = await checkUnreadNotificationsUseCase(user.id)

    const allPermissions = roles.flatMap((r) => r.permissions ?? [])
    const uniquePermissions = Array.from(new Set(allPermissions))

    const data = {
      email: user.email,
      name: user.fullName,
      id: user.id,
      status: user.status,
      roles: roles.map((r) => ({ id: r.id, name: r.name })),
      permissions: uniquePermissions,
    }

    return {
      success: true,
      data,
      hasUnreadNotifications,
    }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Error desconocido' }
  }
}
