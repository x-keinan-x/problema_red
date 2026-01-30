import { CenterRepository, CenterSupplyRequestRepository, UserCenterRepository, UserSocialOrganizationRepository } from 'database/repositories'
import { CenterSupplyRequestStatus, CenterSupplyRequestType } from 'domain-clean/enums'
import { centerAdminRole, socialOrganizationAdminRole } from 'domain-clean/role/role-mapping'

import { Center } from '../../center/center.entity'
import { getCurrentUserUseCase } from '../../user/use-cases'

export const listPaginatedCenterSupplyRequestsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    types?: CenterSupplyRequestType[]
    centerIds?: string[]
    status?: CenterSupplyRequestStatus
    from?: string
    until?: string
    socialOrganizationId?: string
    searchTerm?: string
    withdrawalDate?: string
  }
  includeRelations?: {
    centerOffer?: boolean
  }
}) => {
  const centerSupplyRequestRepository = new CenterSupplyRequestRepository()
  const userSocialOrganizationRepository = new UserSocialOrganizationRepository()
  const centerRepository = new CenterRepository()
  const userCenterRepository = new UserCenterRepository()
  const user = await getCurrentUserUseCase()
  const includeRelations = {
    center: true,
    ...(params.includeRelations ?? {}),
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

  const paramsFilters = params.filters ?? {}
  const filters = { ...paramsFilters }
  const centers: Center[] = []

  if (role === centerAdminRole && !paramsFilters.withdrawalDate) {
    const userCenter = await userCenterRepository.getByUserId(user.id)

    if (!userCenter || !userCenter.center) {
      throw new Error('Centro no encontrado')
    }

    centers.push(userCenter.center)
    filters.centerIds = [userCenter.centerId]
  } else if (role === socialOrganizationAdminRole && !paramsFilters.withdrawalDate) {
    const userSocialOrganization = await userSocialOrganizationRepository.getByUserId(user.id)

    if (!userSocialOrganization || !userSocialOrganization.socialOrganization) {
      throw new Error('Organización social no encontrada')
    }

    const organizationCenters = await centerRepository.list({
      filters: {
        socialOrganizationId: userSocialOrganization.socialOrganization.id,
      },
    })

    centers.push(...organizationCenters)
    filters.socialOrganizationId = userSocialOrganization.socialOrganization.id
  }

  const { centerSupplyRequests, totalCount } = await centerSupplyRequestRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters,
    includeRelations,
  })

  return {
    centerSupplyRequests,
    centers,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
