import { SupervisionVisitRepository } from 'database/repositories'

export const getSupervisionVisitUseCase = async (
  id: string,
  includeRelations?: { center?: boolean; assignedUser?: boolean },
) => {
  const supervisionVisitRepository = new SupervisionVisitRepository()
  const supervisionVisit = await supervisionVisitRepository.getById(id, includeRelations)

  return supervisionVisit
}
