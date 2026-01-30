import { listPaginatedSupervisionPlanningsWithVisitAndCenterAndSocialOrganizationUseCase } from 'domain-clean/supervision/use-cases/list-paginated-supervision-plannings-with-visit-and-center-and-social-organization.use-case'

export const listPaginatedSupervisionPlanningsWithVisitAndCenterAndSocialOrganization =
  async (params: { page: number; pageSize: number; search?: string }) => {
    try {
      const result =
        await listPaginatedSupervisionPlanningsWithVisitAndCenterAndSocialOrganizationUseCase(
          params,
        )

      return result
    } catch {
      return {
        supervisionPlanningsWithRelations: [],
        pagination: {
          currentPage: params.page,
          totalCount: 0,
        },
      }
    }
  }
