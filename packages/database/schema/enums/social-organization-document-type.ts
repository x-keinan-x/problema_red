import { pgEnum } from 'drizzle-orm/pg-core'

export const socialOrganizationDocumentTypeEnum = pgEnum('social_organization_document_type', [
  'STATUTE',
  'CONSTITUTION_ACT',
  'VALIDITY_CERTIFICATE',
  'TAX_ID',
  'LEGAL_REPRESENTATIVE_ID',
  'ASSEMBLY_ACT',
  'ACCOUNTING_BALANCE',
  'EXEMPT_RESOLUTION_15',
  'TRIPLICATE_CERTIFICATE_15',
])
