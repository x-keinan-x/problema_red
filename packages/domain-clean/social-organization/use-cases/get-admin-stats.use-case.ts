import { CenterSupplyRequestRepository, DonationCorrelativeRepository, UserCenterRepository, UserSocialOrganizationRepository } from 'database/repositories'
import { CenterSupplyRequestStatus, DonationCorrelativeStatus } from 'domain-clean/enums'
import { centerAdminRole, socialOrganizationAdminRole } from 'domain-clean/role/role-mapping'

import { getCurrentUserUseCase } from '../../user/use-cases'

export const getAdminStatsUseCase = async () => {
  const donationCorrelativeRepository = new DonationCorrelativeRepository()
  const centerSupplyRequestRepository = new CenterSupplyRequestRepository()
  const userSocialOrganizationRepository = new UserSocialOrganizationRepository()
  const userCenterRepository = new UserCenterRepository()
  const user = await getCurrentUserUseCase()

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

  let centerId: string | null = null
  let socialOrganizationId: string | null = null

  if (resolvedRole === centerAdminRole) {
    const userCenter = await userCenterRepository.getByUserId(user.id)

    if (!userCenter || !userCenter.center) {
      throw new Error('Centro no encontrado')
    }

    centerId = userCenter.centerId
    socialOrganizationId = userCenter.center.socialOrganizationId
  } else if (resolvedRole === socialOrganizationAdminRole) {
    const userSocialOrganization = await userSocialOrganizationRepository.getByUserId(user.id)

    if (!userSocialOrganization || !userSocialOrganization.socialOrganization) {
      throw new Error('Organización social no encontrada')
    }

    socialOrganizationId = userSocialOrganization.socialOrganizationId
  } else {
    throw new Error('Rol no soportado')
  }

  const baseFilters: {
    centerIds?: string[]
    socialOrganizationId?: string
  } = {
    ...(centerId ? { centerIds: [centerId] } : {}),
    ...(socialOrganizationId ? { socialOrganizationId } : {}),
  }

  const [pendingRetrievalRDT, pendingRetrievalChannel, channelBoxes, rdtBoxesAvailable] = await Promise.all([
    donationCorrelativeRepository.count({
      filters: {
        ...baseFilters,
        status: DonationCorrelativeStatus.ACCEPTED,
      },
    }),
    centerSupplyRequestRepository.count({
      filters: {
        ...baseFilters,
        status: CenterSupplyRequestStatus.ACCEPTED,
      },
    }),
    centerSupplyRequestRepository.count({
      filters: {
        ...baseFilters,
        status: CenterSupplyRequestStatus.PENDING,
      },
    }),
    donationCorrelativeRepository.count({
      filters: {
        ...baseFilters,
        status: DonationCorrelativeStatus.PUBLISHED,
      },
    }),
  ])

  return {
    pendingRetrievalRDT,
    pendingRetrievalChannel,
    channelBoxes,
    surveys: 0,
    rdtBoxesAvailable,
  }
}
