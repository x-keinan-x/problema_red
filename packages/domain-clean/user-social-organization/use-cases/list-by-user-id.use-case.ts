import { CenterRepository, UserCenterRepository, UserSocialOrganizationRepository } from 'database/repositories'

import { Center } from '../../center/center.entity'
import { centerAdminRole, socialOrganizationAdminRole } from '../../role/role-mapping'
import { getCurrentUserUseCase } from '../../user/use-cases'
import { UserSocialOrganization } from '../user-social-organization.entity'

export const listSocialOrganizationsByUserIdUseCase = async () => {
  const userSocialOrganizationRepository = new UserSocialOrganizationRepository()
  const centerRepository = new CenterRepository()
  const userCenterRepository = new UserCenterRepository()
  const user = await getCurrentUserUseCase()
  const result: {
    userSocialOrganizations: UserSocialOrganization[]
    centers: Center[]
  } = {
    userSocialOrganizations: [],
    centers: [],
  }

  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  const hasCenterAdminRole = user.roles.some((userRole) => userRole === centerAdminRole)
  const hasSocialOrganizationAdminRole = user.roles.some(
    (userRole) => userRole === socialOrganizationAdminRole,
  )
  const role = hasCenterAdminRole
    ? centerAdminRole
    : hasSocialOrganizationAdminRole
      ? socialOrganizationAdminRole
      : undefined

  if (role === centerAdminRole) {
    const userCenter = await userCenterRepository.getByUserId(user.id)

    if (userCenter?.center) {
      return {
        ...result,
        centers: [userCenter.center],
      }
    }

    return result
  }

  if (role === socialOrganizationAdminRole) {
    const userSocialOrganizations = await userSocialOrganizationRepository.list({
      filters: {
        userId: user.id,
      },
    })

    if (userSocialOrganizations.length === 0) {
      return result
    }

    const socialOrganizationIds = userSocialOrganizations.map(
      (item) => item.socialOrganizationId,
    )

    const allCenters = await centerRepository.list({
      filters: {
        socialOrganizationId: { in: socialOrganizationIds },
      },
      includeRelations: {},
    })

    return {
      userSocialOrganizations,
      centers: allCenters,
    }
  }

  return result
}
