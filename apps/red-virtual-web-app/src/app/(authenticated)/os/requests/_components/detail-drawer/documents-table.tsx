'use client'

import { RejectionReason, SocialOrganizationDocumentType, SocialOrganizationDocumentStatus } from 'domain-clean/enums'
import { Download, Info, Upload, X, Loader2 } from 'lucide-react'
import { socialOrganizationDocumentTypeTranslation, rejectionReasonTranslation } from 'translations'

import { Button, Switch, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'ui'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from 'ui/components/table'

import { DocumentWithStatus } from '../../_utils/document-status.utils'

interface DocumentsTableProps {
  documents: DocumentWithStatus[]
  isLoading: boolean
  uploadingDocumentId: string
  onDownload: (documentId: string) => void
  onDelete: (documentId: string) => void
  onUploadClick: (documentType: SocialOrganizationDocumentType) => void
  onValidationChange: (documentId: string, isValidated: boolean) => void
  onRejectionReasonChange: (documentId: string, reason: RejectionReason) => void
}

export function DocumentsTable({
  documents,
  isLoading,
  uploadingDocumentId,
  onDownload,
  onDelete,
  onUploadClick,
  onValidationChange,
  onRejectionReasonChange,
}: DocumentsTableProps) {
  if (isLoading) {
    return (<Loader2 className="mx-auto size-6 animate-spin" />)
  }
  
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-2/5">Tipo de Documento</TableHead>
          <TableHead className="w-1/6">Archivo</TableHead>
          <TableHead className="w-1/6">Validar</TableHead>
          <TableHead className="w-1/4">Motivo</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {documents.map((document) => (
          <TableRow key={document.documentType}>
            <TableCell>
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 size-4 shrink-0 text-gray-500" />
                <span className="leading-relaxed">{socialOrganizationDocumentTypeTranslation[document.documentType]}</span>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                {document.hasFile ? (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDownload(document.id)}
                      className="size-8 p-0"
                    >
                      <Download className="size-4 text-blue-600" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(document.id)}
                      className="size-8 p-0"
                    >
                      <X className="size-4 text-red-600" />
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                        onClick={() => onUploadClick(document.documentType)}
                    disabled={uploadingDocumentId === document.documentType}
                    className="size-8 p-0"
                  >
                    {uploadingDocumentId === document.documentType ? (
                      <Loader2 className="size-4 animate-spin text-blue-600" />
                    ) : (
                      <Upload className="size-4 text-blue-600" />
                    )}
                  </Button>
                )}
              </div>
            </TableCell>
            <TableCell>
              {document.hasFile ? (
                <Switch
                  checked={document.status === SocialOrganizationDocumentStatus.APPROVED}
                  onCheckedChange={(checked) => onValidationChange(document.id, checked)}
                />
              ) : null}
            </TableCell>
            <TableCell>
              {document.status === SocialOrganizationDocumentStatus.REJECTED && document.hasFile ? (
                <Select 
                  value={document.rejectionReason ?? ''} 
                  onValueChange={(value) => onRejectionReasonChange(document.id, value as RejectionReason)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Seleccione Motivo" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(RejectionReason).map((reason) => (
                      <SelectItem key={reason} value={reason}>
                        {rejectionReasonTranslation[reason]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : null}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
