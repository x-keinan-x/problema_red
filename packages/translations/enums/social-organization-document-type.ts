import { SocialOrganizationDocumentType } from 'domain-clean/enums'

export const socialOrganizationDocumentTypeTranslation: Record<
  SocialOrganizationDocumentType,
  string
> = {
  [SocialOrganizationDocumentType.STATUTE]: 'Estatuto',
  [SocialOrganizationDocumentType.CONSTITUTION_ACT]: 'Acta de Constitución',
  [SocialOrganizationDocumentType.VALIDITY_CERTIFICATE]:
    'Certificado de Vigencia Personalidad Jurídica con nómina de Directorio',
  [SocialOrganizationDocumentType.TAX_ID]: 'Rol único Tributario (SII)',
  [SocialOrganizationDocumentType.LEGAL_REPRESENTATIVE_ID]:
    'Copia Cédula Identidad Representante Legal',
  [SocialOrganizationDocumentType.ASSEMBLY_ACT]: 'Última Acta de Asamblea o Directorio',
  [SocialOrganizationDocumentType.ACCOUNTING_BALANCE]:
    'Balance Contable / Informe Ingreso y Egreso',
  [SocialOrganizationDocumentType.EXEMPT_RESOLUTION_15]: 'Resolución Exenta 15',
  [SocialOrganizationDocumentType.TRIPLICATE_CERTIFICATE_15]: 'Triplicado Certificado Res. 15',
}
