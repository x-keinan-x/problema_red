import { CenterRepository, DonationCorrelativeRepository, UserCenterRepository, UserSocialOrganizationRepository } from 'database/repositories'
import { DonationCorrelativeStatus, DonationCorrelativeType } from 'domain-clean/enums'
import { centerAdminRole, socialOrganizationAdminRole } from 'domain-clean/role/role-mapping'

import { Center } from '../../center/center.entity'
import { getCurrentUserUseCase } from '../../user/use-cases'

export const listPaginatedDonationCorrelativesUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    types?: DonationCorrelativeType[]
    status?: DonationCorrelativeStatus
    centerIds?: string[]
    offerorIds?: string[]
    from?: string
    until?: string
    socialOrganizationId?: string
  }
}) => {
  const donationCorrelativeRepository = new DonationCorrelativeRepository()
  const userSocialOrganizationRepository = new UserSocialOrganizationRepository()
  const userCenterRepository = new UserCenterRepository()
  const centerRepository = new CenterRepository()
  const user = await getCurrentUserUseCase()
  const includeRelations = {
    offerorStore: true,
    rdtOffer: true,
    donationBoxes: true,
  }

  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  const hasCenterAdminRole = user.roles.some((userRole) => userRole === centerAdminRole)
  const hasSocialOrganizationAdminRole = user.roles.some(
    (userRole) => userRole === socialOrganizationAdminRole,
  )
  const resolvedRole = hasCenterAdminRole
    ? centerAdminRole
    : hasSocialOrganizationAdminRole
      ? socialOrganizationAdminRole
      : undefined

  const filters = { ...(params.filters ?? {}) }
  const centers: Center[] = []

  if (resolvedRole === centerAdminRole) {
    const userCenter = await userCenterRepository.getByUserId(user.id)

    if (!userCenter || !userCenter.center) {
      throw new Error('Centro no encontrado')
    }

    centers.push(userCenter.center)
    filters.centerIds = [userCenter.centerId]
  } else if (resolvedRole === socialOrganizationAdminRole) {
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

  const { donationCorrelatives, totalCount } = await donationCorrelativeRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters,
    includeRelations,
  })

  return {
    donationCorrelatives,
    centers,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
