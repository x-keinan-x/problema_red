import { SupervisionVisitRepository, UserRepository } from 'database/repositories'

import { UserStatus } from '../../enums'
import { socialAssistantRoles } from '../../role/role-mapping'
import { listRolesUseCase } from '../../role/use-cases/list.use-case'

export const assignSocialWorkerToVisitUseCase = async (params: {
  supervisionVisitId: string
  assignedUserId: string
  scheduledAt?: string
}) => {
  // Check that assigned user is an active social worker
  const userRepository = new UserRepository()
  const assignedUser = await userRepository.getById(params.assignedUserId)
  if (!assignedUser) throw new Error('Usuario asignado no encontrado')

  const assignedUserRoles = await listRolesUseCase({ ids: assignedUser.roles })

  // Check that user is active
  if (assignedUser.status !== UserStatus.ACTIVE) {
    throw new Error('Usuario asignado debe estar activo')
  }

  // Check that assigned user has role of social worker
  const socialAssistantRoleSet = new Set(socialAssistantRoles)
  if (!assignedUserRoles.some((role) => socialAssistantRoleSet.has(role.id))) {
    throw new Error('Usuario asignado debe ser Trabajadora Social')
  }

  const supervisionVisitRepository = new SupervisionVisitRepository()
  const supervisionVisit = await supervisionVisitRepository.updateById(params.supervisionVisitId, {
    assignedUserId: params.assignedUserId,
    scheduledAt: params.scheduledAt,
  })

  return supervisionVisit
}
