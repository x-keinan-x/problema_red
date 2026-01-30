import { SupervisionPlanningRepository } from 'database/repositories'
import { SupervisionPlanningInput } from 'database/schema'

export const createSupervisionPlanningUseCase = async (params: SupervisionPlanningInput) => {
  const supervisionPlanningRepository = new SupervisionPlanningRepository()

  const supervisionPlanning = await supervisionPlanningRepository.create(params)

  return supervisionPlanning
}
