import { SupervisionVisitRepository } from 'database/repositories'

type MarkAsConductedSupervisionVisitParams = {
  supervisionVisitId: string
  conductedAt: string
  findings?: string | null
  priorityChangeRequested?: boolean
  followUpRequired?: boolean
}

export const markAsConductedSupervisionVisitUseCase = async (
  params: MarkAsConductedSupervisionVisitParams,
) => {
  const supervisionVisitRepository = new SupervisionVisitRepository()

  const updatedSupervisionVisit = await supervisionVisitRepository.updateById(
    params.supervisionVisitId,
    {
      conductedAt: params.conductedAt,
      findings: params.findings ?? null,
      priorityChangeRequested: params.priorityChangeRequested ?? false,
      followUpRequired: params.followUpRequired ?? false,
    },
  )

  if (!updatedSupervisionVisit) {
    throw new Error(
      `Mark As Conducted Supervision Visit with id: ${params.supervisionVisitId}: Error`,
    )
  }

  return updatedSupervisionVisit
}
