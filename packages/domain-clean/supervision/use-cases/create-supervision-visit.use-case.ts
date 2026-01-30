import { SupervisionVisitRepository } from 'database/repositories'
import { SupervisionVisitInput } from 'database/schema'

export const createSupervisionVisitUseCase = async (params: SupervisionVisitInput) => {
  const supervisionVisitRepository = new SupervisionVisitRepository()

  const supervisionVisit = await supervisionVisitRepository.create(params)

  return supervisionVisit
}
