import { CenterWithRelations } from 'domain-clean/center/center.entity'

import { CenterColumns } from '../_components/center-list.columns'

export function centerToColumnData(centers: CenterWithRelations[]): CenterColumns[] {
  return centers.map((center) => ({
    socialOrganizationId: String(center.socialOrganization?.displayId) || '-',
    centerId: center.id,
    centerDisplayId: center.displayId,
    socialOrganizationLegalName: center.socialOrganization?.legalName ?? '-',
    socialOrganizationName: center.socialOrganization?.name ?? '-',
    centerName: center.name,
    description: center.descriptionId,
    deliveryType: center.centerConfiguration?.appliesBasket
      ? 'Entrega canasta'
      : 'No entrega canasta',
    appliesBasket: center.centerConfiguration?.appliesBasket ?? false,
    acceptsSeals: center.centerConfiguration?.acceptsSeals ?? false,
    appliesOverstock: center.appliesOverstock,
    priority: center.priority,
    status: center.status,
  }))
}
