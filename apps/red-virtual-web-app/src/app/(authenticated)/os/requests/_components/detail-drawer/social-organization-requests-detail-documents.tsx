'use client'

import { Button, H2, Separator, Input } from 'ui'

import { useListSocialOrganizationDocumentsFetcher } from '../../_fetchers/use-list-social-organization-documents.fetcher'
import { useDocumentOperations } from '../../_hooks/use-document-operations'
import { mapDocumentsWithStatus } from '../../_utils/document-status.utils'
import { DocumentsTable } from './documents-table'

interface SocialOrganizationRequestsDetailDocumentsProps {
  socialOrganizationRequestId: string
}

export function SocialOrganizationRequestsDetailDocuments({ 
  socialOrganizationRequestId 
}: SocialOrganizationRequestsDetailDocumentsProps) {
  const { data: documents, isLoading } = useListSocialOrganizationDocumentsFetcher(socialOrganizationRequestId)
  
  const {
    uploadingDocumentId,
    pendingChanges,
    isSaving,
    fileInputRef,
    hasPendingChanges,
    canSaveChanges,
    handleDownload,
    handleDelete,
    handleUploadClick,
    handleFileChange,
    handleValidationChange,
    handleRejectionReasonChange,
    handleSaveChanges,
  } = useDocumentOperations(socialOrganizationRequestId)
  
  const documentsWithStatus = mapDocumentsWithStatus(documents ?? [], pendingChanges)

  return (
    <div className="space-y-4">
      <H2 className="text-lg font-semibold">Documentos</H2>
      <Separator />
     
      <DocumentsTable
        documents={documentsWithStatus}
        isLoading={isLoading}
        uploadingDocumentId={uploadingDocumentId ?? ''}
        onDownload={handleDownload}
        onDelete={handleDelete}
        onUploadClick={handleUploadClick}
        onValidationChange={handleValidationChange}
        onRejectionReasonChange={handleRejectionReasonChange}
      />
      
      {!isLoading && (
        <div className="sticky bottom-4 z-10 flex justify-end">
          <Button
            onClick={handleSaveChanges}
            disabled={isSaving || !hasPendingChanges || !canSaveChanges}
            variant="primary"
            className="shadow-lg"
            loading={isSaving}
          >
            Guardar Cambios
          </Button>
        </div>
      )}
      
      <Input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  )
}
