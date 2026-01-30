'use client'

import { UserStatus } from 'domain-clean/enums'
import { UserData } from 'domain-clean/user/user.entity'
import { KeyRound, Pencil, Plus, X } from 'lucide-react'
import { useState } from 'react'

import {
  AccordionDataTable,
  Button,
  useAlertContext,
} from 'ui'

import { forgotPasswordAction } from '../../../(auth)/login/_actions/forgot-password.action'
import { editUserAction } from '../../users/_actions/edit-user.action'
import { AddSocialOrganizationUserForm } from './add-social-organization-user-form'
import {
  SocialOrganizationUserRowData, getSocialOrganizationUsersListColumns, getUsersAccordionData
} from './social-organization-users-list.columns'

interface SocialOrganizationUsersTableProps {
  data: UserData[]
  loading?: boolean
  socialOrganizationId: string
  onUsersChange?: () => void
}

export function SocialOrganizationUsersTable({ 
  data, 
  loading, 
  socialOrganizationId,
  onUsersChange 
}: SocialOrganizationUsersTableProps) {
  const [isAddFormOpen, setIsAddFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<UserData | null>(null)
  const { showSuccess, showError } = useAlertContext()
  
  const users: SocialOrganizationUserRowData[] = data?.map(user => ({
    id: user.id,
    email: user.email || '',
    firstName: user.firstName || '',
    lastName: `${user.fatherLastName || ''} ${user.motherLastName || ''}`.trim() || '',
    rut: user.rut || '',
    phone: user.phone,
    roles: user.roles || [],
    status: user.status || 'INACTIVE'
  })) || []

  const handleToggleUserStatus = async (user: SocialOrganizationUserRowData) => {
    try {
      const result = await editUserAction({ id: user.id, status: UserStatus.INACTIVE })
      
      if (result.success) {
        showSuccess('Usuario desactivado', 'El usuario ha sido desactivado correctamente')
        onUsersChange?.()
      } else {
        showError('Error al cambiar estado', result.message)
      }
    } catch {
      showError('Error al cambiar estado', 'No se pudo cambiar el estado del usuario')
    }
  }

  const handleResetUserPassword = async (user: SocialOrganizationUserRowData) => {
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

  const openEditForm = (user: SocialOrganizationUserRowData) => {
    const userEntity = data.find(u => u.id === user.id)
    setEditingUser(userEntity || null)
    setIsAddFormOpen(true)
  }

  const closeForm = () => {
    setIsAddFormOpen(false)
    setEditingUser(null)
  }

  const columns = getSocialOrganizationUsersListColumns()

  return (
    <div className="space-y-4">
      <AddSocialOrganizationUserForm
        isOpen={isAddFormOpen}
        onClose={closeForm}
        onSubmit={() => onUsersChange?.()}
        editUser={editingUser}
        isEditMode={!!editingUser}
        socialOrganizationId={socialOrganizationId}
      />

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium leading-none text-gray-900">Listado de Usuarios</h2>
        {!isAddFormOpen && (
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

      <hr className="border-t border-gray-200" />

      <div className="rounded-lg border border-gray-200">
        <AccordionDataTable
          columns={columns}
          data={users}
          page={1}
          pageSize={10}
          total={users.length}
          loading={loading}
          hidePagination={true}
          getAccordionData={getUsersAccordionData}
          customActionButtons={(user) => (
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
                disabled={user.status === UserStatus.PENDING_PASSWORD}
              />
            </div>
          )}
        />
      </div>
    </div>
  )
}
