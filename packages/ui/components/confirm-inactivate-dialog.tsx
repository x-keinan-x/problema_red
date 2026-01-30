import { ConfirmDeleteDialog } from './confirm-delete-dialog'

interface ConfirmInactivateDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  itemName?: string
  onConfirm: (inactivatedReason?: string) => void
  onCancel?: () => void
  inactivatedReasonInput?: boolean
  inactivatedReasonPlaceholder?: string
  maxReasonLength?: number
  inputLabel?: string
  requireInactivatedReason?: boolean
}

export function ConfirmInactivateDialog({
  open,
  onOpenChange,
  title,
  description,
  itemName,
  onConfirm,
  onCancel,
  inactivatedReasonInput = true,
  inactivatedReasonPlaceholder = 'Ej: Elemento inactivo, error en datos...',
  maxReasonLength = 200,
  inputLabel = 'Razón de inactivación (opcional)',
  requireInactivatedReason = false,
}: ConfirmInactivateDialogProps) {
  const defaultDescription = itemName
    ? `El elemento "${itemName}" quedará inactivo.`
    : 'El elemento quedará inactivo.'

  return (
    <ConfirmDeleteDialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description || defaultDescription}
      itemName={itemName}
      onConfirm={onConfirm}
      onCancel={onCancel}
      confirmButtonText="Inactivar"
      cancelButtonText="Cancelar"
      deletedReasonInput={inactivatedReasonInput}
      deletedReasonPlaceholder={inactivatedReasonPlaceholder}
      maxReasonLength={maxReasonLength}
      inputLabel={inputLabel}
      requireDeletedReason={requireInactivatedReason}
    />
  )
}
