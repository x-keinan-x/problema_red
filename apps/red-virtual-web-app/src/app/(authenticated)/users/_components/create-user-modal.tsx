import { Dialog, DialogContent, DialogHeader, DialogTitle, useAlertContext } from 'ui'

import { CreateUserForm } from './forms/create-user-form'

interface CreateUserModalProps {
  isOpen: boolean
  onClose: () => void
  roles: {
    id: number
    name: string
  }[]
}

export const CreateUserModal = ({ isOpen, onClose, roles }: CreateUserModalProps) => {
  const { showSuccess } = useAlertContext()

  const handleSuccess = () => {
    showSuccess('Usuario creado exitosamente', 'El usuario ha sido creado')
    onClose()
  }

  const handleClose = () => {
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl overflow-hidden">
        <DialogHeader>
          <DialogTitle>Crear Nuevo Usuario</DialogTitle>
        </DialogHeader>

        <div className="size-full">
          <CreateUserForm onSuccess={handleSuccess} onCancel={onClose} roles={roles} />
        </div>
      </DialogContent>
    </Dialog>
  )
}
