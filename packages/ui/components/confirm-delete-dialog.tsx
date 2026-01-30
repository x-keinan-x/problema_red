import React from 'react'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './alert-dialog'
import { Input } from './input'

interface ConfirmDeleteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  itemName?: string
  onConfirm: (deletedReason?: string) => void
  onCancel?: () => void
  confirmButtonText?: string
  cancelButtonText?: string
  deletedReasonInput?: boolean
  deletedReasonPlaceholder?: string
  maxReasonLength?: number
  inputLabel?: string
  requireDeletedReason?: boolean
}

export const ConfirmDeleteDialog: React.FC<ConfirmDeleteDialogProps> = ({
  open,
  onOpenChange,
  title = '¿Estás seguro?',
  description,
  itemName,
  onConfirm,
  onCancel,
  confirmButtonText = 'Eliminar',
  cancelButtonText = 'Cancelar',
  deletedReasonInput = true,
  deletedReasonPlaceholder = 'Ej: Elemento descontinuado, error en datos...',
  maxReasonLength = 200,
  inputLabel = 'Razón de eliminación (opcional)',
  requireDeletedReason = false,
}) => {
  const [deletedReason, setDeletedReason] = React.useState('')

  const isReasonValid = !requireDeletedReason || deletedReason.trim().length > 0

  const handleConfirm = () => {
    onConfirm(deletedReason || undefined)
    setDeletedReason('')
  }

  const handleCancel = () => {
    setDeletedReason('')
    onCancel?.()
  }

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setDeletedReason('')
    }
    onOpenChange(newOpen)
  }

  const defaultDescription = itemName
    ? `Esta acción eliminará el elemento "${itemName}". Esta acción no se puede deshacer.`
    : 'Esta acción no se puede deshacer.'

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description || defaultDescription}</AlertDialogDescription>
        </AlertDialogHeader>
        {deletedReasonInput && (
          <div className="py-4">
            <label htmlFor="deleted-reason" className="mb-2 block text-sm font-medium">
              {inputLabel}
            </label>
            <Input
              id="deleted-reason"
              placeholder={deletedReasonPlaceholder}
              value={deletedReason}
              onChange={(e) => setDeletedReason(e.target.value)}
              maxLength={maxReasonLength}
              className="w-full"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {deletedReason.length}/{maxReasonLength} caracteres
            </p>
          </div>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel onClick={handleCancel}>{cancelButtonText}</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleConfirm}
            disabled={!isReasonValid}
          >
            {confirmButtonText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
