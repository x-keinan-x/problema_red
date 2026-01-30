import { ApplicantRelationWithOS } from 'domain-clean/enums'

export const applicantRelationWithOSTranslation: Record<ApplicantRelationWithOS, string> = {
  [ApplicantRelationWithOS.DIRECTORY_MEMBER]: 'Miembro del directorio',
  [ApplicantRelationWithOS.BENEFICIARY]: 'Beneficiario',
  [ApplicantRelationWithOS.VOLUNTEER]: 'Voluntario',
  [ApplicantRelationWithOS.EXTERNAL]: 'Externo',
}
