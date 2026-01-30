'use client'

import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { UserStatus } from 'domain-clean/enums'
import { getRoleNames } from 'domain-clean/role/role-mapping'
import { User } from 'domain-clean/user/user.entity'
import { KeyRound, Pencil, Plus, X } from 'lucide-react'
import { useState } from 'react'

import {
  AccordionDataTable,
  Button,
  Card,
  CardContent,
  CardHeader,
  H2,
  KeyValuePair,
  useAlertContext,
} from 'ui'

import { forgotPasswordAction } from '../../../../(auth)/login/_actions/forgot-password.action'
import { editUserAction } from '../../../users/_actions/edit-user.action'
import { AddUserForm } from './add-user-form'
import { getCenterUsersListColumns } from './center-users-list.columns'
import { DrawerMode } from './edit-center-drawer'

interface CenterUsersTableProps {
  data: CenterWithRelations  
  loading?: boolean
  mode?: DrawerMode
  onCenterInfoChange?: () => void
}

const getUsersAccordionData = (user: User): KeyValuePair[] => [
  { label: 'Rut', value: user.rut || '-' },
  { label: 'Nombre', value: user.firstName || '-' },
  { label: 'Apellido Paterno', value: user.fatherLastName || '-' },
  { label: 'Apellido Materno', value: user.motherLastName || '-' },
  { label: 'Email', value: user.email || '-' },
  { label: 'Roles', value: getRoleNames(user.roles) || '-' },
  { label: 'Bloqueado', value: user.status === UserStatus.ACTIVE ? 'No' : 'Sí' },
]

export function CenterUsersTable({ data, loading, mode, onCenterInfoChange }: CenterUsersTableProps) {
  const [isAddFormOpen, setIsAddFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const { showSuccess, showError } = useAlertContext()
  
  const centerUsers: User[] = data?.centerUsers || []

  const handleToggleUserStatus = async (user: User) => {
    try {
      const result = await editUserAction({ id: user.id, status: UserStatus.INACTIVE })
      
      if (result.success) {
        showSuccess('Usuario eliminado', 'El usuario ha sido desactivado correctamente')
        onCenterInfoChange?.()
      } else {
        showError('Error al cambiar estado', result.message)
      }
    } catch {
      showError('Error al cambiar estado', 'No se pudo cambiar el estado del usuario')
    }
  }

  const handleResetUserPassword = async (user: User) => {
    try {
      const result = await forgotPasswordAction(user.email)
      
      if (result.success) {
        showSuccess('Email enviado', 'Se ha enviado un email con las instrucciones para resetear la contraseña')
      } else {
        showError('Error al enviar email', result.message)
      }
    } catch {
      showError('Error al enviar email', 'No se pudo enviar el email de reset de contraseña')
    }
  }

  const openEditForm = (user: User) => {
    setEditingUser(user)
    setIsEditMode(true)
    setIsAddFormOpen(true)
  }

  const closeForm = () => {
    setIsAddFormOpen(false)
    setEditingUser(null)
    setIsEditMode(false)
  }

  const columns = getCenterUsersListColumns({
    mode,
    onEditUser: openEditForm,
    onDeleteUser: handleToggleUserStatus,
    onResetPassword: handleResetUserPassword,
  })

  return (
    <div className="space-y-4">
      <AddUserForm
        isOpen={isAddFormOpen}
        onClose={closeForm}
        onSubmit={() => onCenterInfoChange?.()}
        editUser={editingUser}
        isEditMode={isEditMode}
        centerId={data.id}
      />

      <Card className="gap-5 p-5">
        <CardHeader className="p-0">
          <div className="flex items-center justify-between">
            <H2 className="text-base font-semibold">Listado de Usuarios del centro</H2>
            {mode !== 'view' && !isAddFormOpen && (
              <Button
                onClick={() => setIsAddFormOpen(true)}
                icon={<Plus size={16} />}
                variant="primary"
                size="sm"
              >
                Agregar
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <AccordionDataTable
            columns={columns}
            data={centerUsers}
            page={1}
            pageSize={10}
            total={centerUsers.length}
            loading={loading}
            hidePagination={true}
            getAccordionData={getUsersAccordionData}
            customActionButtons={(user) => {
              if (mode === 'view') {
                return null
              }
              
              return (
                <div className="flex gap-1">
                  <Button
                    variant="secondary"
                    icon={<KeyRound size={16} />}
                    className="px-2"
                    onClick={() => handleResetUserPassword(user)}
                  />
                  <Button
                    variant="secondary"
                    icon={<Pencil size={16} />}
                    className="px-2"
                    onClick={() => openEditForm(user)}
                  />
                  <Button
                    variant="secondary"
                    icon={<X size={16} />}
                    className="px-2"
                    onClick={() => handleToggleUserStatus(user)}
                  />
                </div>
              )
            }}
          />
        </CardContent>
      </Card>
    </div>
  )
}
