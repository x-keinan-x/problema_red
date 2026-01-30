import { formatRut } from '@abstract-cl/rut-ts'
import {
  SocialOrganizationRequestStatus,
} from 'domain-clean/enums'
import {
  applicantRelationWithOSTranslation,
  socialOrganizationTypeTranslation,
  beneficiariesRangeTranslation,
  communeTranslation,
} from 'translations/enums'

import { DataSection } from 'ui'

import { GetSocialOrganizationRequestDetailResponse } from '../_fetchers/use-get-social-organization-request-detail.fetcher'

export function socialOrganizationRequestToDrawerData(
  data?: GetSocialOrganizationRequestDetailResponse,
) {
  if (!data) {
    return {
      id: '',
      sections: [],
      number: '-',
      status: SocialOrganizationRequestStatus.INACTIVE,
      assignedUser: null,
    }
  }

  const sections: DataSection[] = [
    {
      title: 'Datos Solicitante',
      rows: [
        { label: 'Rut', value: formatRut(data.applicantRut) || data.applicantRut },
        { label: 'Nombres', value: data.applicantName },
        { label: 'Apellido Paterno', value: data.applicantFirstLastName },
        { label: 'Apellido Materno', value: data.applicantSecondLastName || '-' },
        { label: 'Teléfono', value: data.applicantPhone || '-' },
        { label: 'Email', value: data.applicantEmail },
        {
          label: '¿Cuál es su relación con la Organización Social?',
          value: applicantRelationWithOSTranslation[data.applicantRelationWithOS],
        },
      ],
    },
    {
      title: 'Datos Organización Social',
      rows: [
        {
          label: 'Rut',
          value: formatRut(data.socialOrganizationRut) ?? '-',
        },
        { label: 'Razón Social', value: data.socialOrganizationLegalName ?? '-' },
        { label: 'Nombre', value: data.socialOrganizationName ?? '-' },
        {
          label: 'Tipo Organización',
          value: data.socialOrganizationType
            ? socialOrganizationTypeTranslation[data.socialOrganizationType]
            : '-',
        },
        { label: 'Comuna', value: data.socialOrganizationCommune
            ? communeTranslation[data.socialOrganizationCommune]
            : '-',
        },
        {
          label: 'Rango número de Beneficiarios',
          value: beneficiariesRangeTranslation[data.beneficiariesRange],
        },
        {
          label: 'Comunas de Operación',
          value:
            data.operatingCommunes
              ?.map(commune => communeTranslation[commune])
              .join(', ') || '-',
        },
      ],
    },
    {
      title: 'Datos Representante Legal',
      rows: [
        {
          label: 'Rut',
          value: formatRut(data.legalRepresentativeRut) ?? '-',
        },
        { label: 'Nombres', value: data.legalRepresentativeFirstName },
        { label: 'Apellido Paterno', value: data.legalRepresentativeFatherLastName },
        { label: 'Apellido Materno', value: data.legalRepresentativeMotherLastName ?? '-' },
        { label: 'Email', value: data.legalRepresentativeEmail },
        { label: 'Teléfono', value: data.legalRepresentativePhone ?? '-' },
      ],
    },
  ]

  return {
    id: data.id,
    number: data.requestNumber?.toString() ?? '-',
    status: data.status,
    assignedUser: data.assignedUser,
    sections,
  }
}
