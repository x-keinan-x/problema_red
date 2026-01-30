import { SupervisionVisitRepository } from 'database/repositories'

type AssignSupervisionVisitParams = {
  supervisionVisitId: string
  assignedUserId: string
  scheduledAt: string
}

export const assignSupervisionVisitUseCase = async (params: AssignSupervisionVisitParams) => {
  const supervisionVisitRepository = new SupervisionVisitRepository()

  const updatedSupervisionVisit = await supervisionVisitRepository.updateById(
    params.supervisionVisitId,
    {
      assignedUserId: params.assignedUserId,
      scheduledAt: params.scheduledAt,
    },
  )

  if (!updatedSupervisionVisit) {
    throw new Error('Assign Supervision Visit: Error')
  }

  return updatedSupervisionVisit
}
