import { SupervisionPlanningRepository } from 'database/repositories'

export const listPaginatedSupervisionPlanningsWithVisitAndCenterAndSocialOrganizationUseCase =
  async (params: { page: number; pageSize: number }) => {
    const supervisionPlanningRepository = new SupervisionPlanningRepository()

    const { supervisionPlanningsWithRelations, totalCount } =
      await supervisionPlanningRepository.listPaginatedWithVisitAndCenterAndSocialOrganization({
        page: params.page,
        pageSize: params.pageSize,
      })

    return {
      supervisionPlanningsWithRelations,
      pagination: {
        currentPage: params.page,
        totalCount,
      },
    }
  }
