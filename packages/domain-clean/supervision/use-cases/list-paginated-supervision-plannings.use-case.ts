import { SupervisionPlanningRepository } from 'database/repositories'

export const listPaginatedSupervisionPlanningsUseCase = async (params: {
  page: number
  pageSize: number
}) => {
  const supervisionPlanningRepository = new SupervisionPlanningRepository()

  const { supervisionPlannings, totalCount } =
    await supervisionPlanningRepository.listPaginated(params)

  return {
    supervisionPlannings,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
