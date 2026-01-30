import { SupervisionPlanning } from 'domain-clean/supervision/supervision-planning.entity'

import { SupervisionPlanningColumns } from '../_components/supervision-planning-list.columns'

export function supervisionPlanningWithRelationsToColumn(
  supervisionPlanningsWithRelations: SupervisionPlanning[],
): SupervisionPlanningColumns[] {
  return supervisionPlanningsWithRelations.flatMap((supervisionPlanningWithRelations) => {
    const supervisionVisits = supervisionPlanningWithRelations.supervisionVisits
    if (!supervisionVisits || supervisionVisits.length === 0) return []

    return supervisionVisits
      .filter((visit) => {
        const center = visit.center
        if (!center) return false
        const socialOrganization = center.socialOrganization
        if (!socialOrganization) return false

        return true
      })
      .map((visit) => {
        const center = visit.center!
        const socialOrganization = center.socialOrganization!

        return {
          id: supervisionPlanningWithRelations.id,
          supervisionVisitId: visit.id,
          socialOrganizationRut: socialOrganization.rut ?? '—',
          socialOrganizationLegalName: socialOrganization.legalName ?? '—',
          centerName: center.name,
          description: center.description ?? '—',
          priority: center.priority,
          dateLastSupervision: supervisionPlanningWithRelations.date ?? '—',
        }
      })
  })
}
