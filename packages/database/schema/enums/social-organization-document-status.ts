import { pgEnum } from 'drizzle-orm/pg-core'

export const socialOrganizationDocumentStatusEnum = pgEnum('social_organization_document_status', [
  'PENDING',
  'APPROVED',
  'REJECTED',
  'OBSERVED',
  'VISITED'
])
