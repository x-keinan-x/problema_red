import { useQueryClient } from '@tanstack/react-query'
import { SocialOrganizationDocumentStatus, SocialOrganizationDocumentType, RejectionReason } from 'domain-clean/enums'
import { useState, useRef } from 'react'

import { useAlertContext } from 'ui'

import { deleteSocialOrganizationDocumentAction } from '../_actions/delete-social-organization-document.action'
import { uploadSocialOrganizationDocumentAction } from '../_actions/upload-social-organization-document.action'
import { validateSocialOrganizationDocumentAction } from '../_actions/validate-social-organization-document.action'
import { getSocialOrganizationDocumentDownloadUrlFetcher } from '../_fetchers/use-get-social-organization-document-download-url.fetcher'
import { PendingChange } from '../_utils/document-status.utils'

export const useDocumentOperations = (socialOrganizationRequestId: string) => {
  const [uploadingDocumentId, setUploadingDocumentId] = useState<string | null>(null)
  const [selectedDocumentType, setSelectedDocumentType] = useState<SocialOrganizationDocumentType | null>(null)
  const [pendingChanges, setPendingChanges] = useState<Record<string, PendingChange>>({})
  const [isSaving, setIsSaving] = useState(false)
  
  const { showSuccess, showError } = useAlertContext()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const queryClient = useQueryClient()

  const handleDownload = async (documentId: string) => {
    try {
      const result = await queryClient.fetchQuery({
        queryKey: ['social-organization-document-download-url', documentId],
        queryFn: () => getSocialOrganizationDocumentDownloadUrlFetcher(documentId),
      })
      
      if (result && result.downloadUrl) {
        window.location.href = result.downloadUrl
      } else {
        showError('Error al descargar documento', 'Error desconocido')
      }
    } catch {
      showError('Error al descargar documento', 'Ocurrió un error inesperado')
    }
  }

  const handleDelete = async (documentId: string) => {
    try {
      const result = await deleteSocialOrganizationDocumentAction(documentId)
      
      if (result.success) {
        showSuccess('Documento eliminado', 'El documento ha sido eliminado correctamente')
        queryClient.invalidateQueries(
          { queryKey: ['social-organization-documents', socialOrganizationRequestId] }
        )
      } else {
        showError('Error al eliminar documento', result.message)
      }
    } catch {
      showError('Error al eliminar documento', 'Ocurrió un error inesperado')
    }
  }

  const handleUploadClick = (documentType: SocialOrganizationDocumentType) => {
    setSelectedDocumentType(documentType)
    fileInputRef.current?.click()
  }

  const handleFileSelect = async (file: File) => {
    if (!selectedDocumentType) return

    setUploadingDocumentId(selectedDocumentType)
    
    try {
      const arrayBuffer = await file.arrayBuffer()
      const supplementBase64 = Buffer.from(arrayBuffer).toString('base64')
      const result = await uploadSocialOrganizationDocumentAction({
        base64: supplementBase64,
        filename: file.name,
        fileType: file.type,
        socialOrganizationRequestId,
        documentType: selectedDocumentType,
      })

      if (result.success) {
        showSuccess('Documento subido', 'El documento ha sido subido correctamente')
        queryClient.invalidateQueries(
          { queryKey: ['social-organization-documents', socialOrganizationRequestId] }
        )
      } else {
        showError('Error al subir documento', result.message || 'No se pudo subir el documento. Inténtalo de nuevo')
      }
    } catch {
      showError('Error al subir documento', 'Ocurrió un error inesperado al subir el documento. Inténtalo de nuevo')
    } finally {
      setUploadingDocumentId(null)
      setSelectedDocumentType(null)
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleValidationChange = (documentId: string, isValidated: boolean) => {
    const newStatus = isValidated ? SocialOrganizationDocumentStatus.APPROVED : SocialOrganizationDocumentStatus.REJECTED
    
    setPendingChanges(prev => ({
      ...prev,
      [documentId]: {
        ...prev[documentId],
        status: newStatus,
        ...(newStatus === SocialOrganizationDocumentStatus.REJECTED && !prev[documentId]?.rejectionReason && {
          rejectionReason: RejectionReason.OTHER
        })
      }
    }))
  }

  const handleRejectionReasonChange = (documentId: string, reason: RejectionReason) => {
    setPendingChanges(prev => ({
      ...prev,
      [documentId]: {
        ...prev[documentId],
        rejectionReason: reason,
        status: prev[documentId]?.status || SocialOrganizationDocumentStatus.REJECTED
      }
    }))
  }

  const canSaveChanges = () => {
    return Object.values(pendingChanges).every(change => {
      if (!change.status) return true
      if (change.status === SocialOrganizationDocumentStatus.REJECTED) {
        return !!change.rejectionReason
      }
      
      return true
    })
  }

  const handleSaveChanges = async () => {
    const hasPendingChanges = Object.keys(pendingChanges).length > 0
    if (!hasPendingChanges || !canSaveChanges()) return

    setIsSaving(true)
    
    try {
      const savePromises = Object.entries(pendingChanges).map(async ([documentId, changes]) => {
        if (!changes.status) return

        return validateSocialOrganizationDocumentAction({
          documentId,
          status: changes.status,
          rejectionReason: changes.status === SocialOrganizationDocumentStatus.APPROVED ? undefined : changes.rejectionReason,
        })
      })

      const results = await Promise.all(savePromises)
      const validResults = results.filter(result => result != null)
      const hasErrors = validResults.some(result => !result.success)

      if (hasErrors) {
        showError('Error al guardar cambios', 'Algunos documentos no pudieron ser validados')
      } else {
        showSuccess('Cambios guardados', 'Los documentos han sido validados correctamente')
        await queryClient.invalidateQueries(
          { queryKey: ['social-organization-documents', socialOrganizationRequestId] }
        )
        setPendingChanges({})
      }
    } catch {
      showError('Error al guardar cambios', 'Ocurrió un error inesperado')
    } finally {
      setIsSaving(false)
    }
  }

  return {
    uploadingDocumentId,
    pendingChanges,
    isSaving,
    fileInputRef,
    hasPendingChanges: Object.keys(pendingChanges).length > 0,
    canSaveChanges: canSaveChanges(),
    handleDownload,
    handleDelete,
    handleUploadClick,
    handleFileChange,
    handleValidationChange,
    handleRejectionReasonChange,
    handleSaveChanges,
  }
}
