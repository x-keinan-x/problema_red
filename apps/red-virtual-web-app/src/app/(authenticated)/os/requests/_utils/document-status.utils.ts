import { SocialOrganizationDocument } from 'database/schema'
import { SocialOrganizationDocumentStatus, SocialOrganizationDocumentType, RejectionReason } from 'domain-clean/enums'

export interface PendingChange {
  status?: SocialOrganizationDocumentStatus
  rejectionReason?: RejectionReason
}

export type DocumentWithStatus = Omit<SocialOrganizationDocument, 'documentType' | 'status' | 'rejectionReason'> & {
  documentType: SocialOrganizationDocumentType
  status: SocialOrganizationDocumentStatus
  rejectionReason: RejectionReason
  hasFile: boolean
}

export const mapDocumentsWithStatus = (
  documents: SocialOrganizationDocument[],
  pendingChanges: Record<string, PendingChange>
): DocumentWithStatus[] => {
  return Object.values(SocialOrganizationDocumentType).map(docType => {
    const existingDoc = documents.find(doc => doc.documentType === docType)
    const pendingChange = pendingChanges[existingDoc?.id ?? '']
    const currentStatus = pendingChange?.status ?? existingDoc?.status
    
    return {
      ...existingDoc,
      documentType: docType,
      status: currentStatus,
      rejectionReason: pendingChange?.rejectionReason ?? existingDoc?.rejectionReason,
      hasFile: !!existingDoc,
    } as DocumentWithStatus
  })
}
