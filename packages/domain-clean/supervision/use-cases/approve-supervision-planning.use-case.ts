import { SupervisionPlanningRepository } from 'database/repositories'

type ApproveSupervisionPlanningParams = {
  id: string
  approvedBy: string
}

export const approveSupervisionPlanningUseCase = async (
  params: ApproveSupervisionPlanningParams,
) => {
  const supervisionPlanningRepository = new SupervisionPlanningRepository()

  const updatedSupervisionPlanning = await supervisionPlanningRepository.updateById(params.id, {
    approvedBy: params.approvedBy,
    approvedAt: new Date().toISOString(),
  })

  if (!updatedSupervisionPlanning) {
    throw new Error(`Approve Supervision Planning with id: ${params.id}: Error`)
  }

  return updatedSupervisionPlanning
}
