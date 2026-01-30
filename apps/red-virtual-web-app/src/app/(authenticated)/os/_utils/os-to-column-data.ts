import { format, parseISO } from 'date-fns'
import type { SocialOrganization } from 'domain-clean/social-organization/social-organization.entity'
import { socialOrganizationDisabledReasonTranslation } from 'translations'

import type { SocialOrganizationColumns } from '../_components/os-list.columns'

export const socialOrganizationToColumnData = (
  socialOrganizations: SocialOrganization[],
): SocialOrganizationColumns[] => {
  return socialOrganizations.map((os) => {
    const inclusionDate = os.inclusionDate ? parseISO(os.inclusionDate) : undefined
    const formattedDate = inclusionDate ? format(inclusionDate, 'dd/MM/yyyy') : '—'

    return {
      id: os.id,
      displayId: os.displayId,
      nombre: os.name,
      rut: os.rut ?? 'Sin RUT',
      estado: os.status,
      motivoInactividad: os.disabledReason
        ? socialOrganizationDisabledReasonTranslation[os.disabledReason]
        : '—',
      centros: os.centers?.length ?? 0,
      incorporada: formattedDate,
      descripcion: os.description?.label ?? '—',
    }
  })
}
