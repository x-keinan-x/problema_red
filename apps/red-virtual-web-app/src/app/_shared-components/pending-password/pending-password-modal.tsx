'use client'

import { Lock } from 'lucide-react'

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription} from 'ui'

import ChangePasswordForm from './change-password-form'
import { WithChangePasswordForm } from './change-password-schema'

interface PendingPasswordModalProps {
  isOpen: boolean
  onClose?: () => void
}

export function PendingPasswordModal({ isOpen, onClose }: PendingPasswordModalProps) {
  const handleClose = () => {
    onClose?.()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="w-full !max-w-xl border-0 [&>button]:hidden" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="size-5" />
            Cambio de Contraseña Requerido
          </DialogTitle>
          <DialogDescription>
            Por seguridad, debes cambiar tu contraseña antes de continuar usando la aplicación.
          </DialogDescription>
        </DialogHeader>
        
        <WithChangePasswordForm>
          <ChangePasswordForm onSuccess={handleClose} />
        </WithChangePasswordForm>
      </DialogContent>
    </Dialog>
  )
}
