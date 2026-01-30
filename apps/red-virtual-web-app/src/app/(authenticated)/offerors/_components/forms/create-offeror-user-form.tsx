'use client'

import { offerorRoles } from 'domain-clean/role/role-mapping'

import { createOfferorUserAction } from '../../_actions/create-offeror-user.action'
import { editUserAction } from '../../../users/_actions/edit-user.action'
import {
  CreateUserSchema,
  defaultUserValues,
} from '../../../users/_components/forms/create-user-schema'
import { OfferorUserRowData } from '../offeror-users-list.columns'
import { BaseUserForm } from './base-user-form'

interface CreateOfferorUserFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateUserSchema) => void
  editItem?: OfferorUserRowData | null
  isEditMode?: boolean
  parentItemId: string
}

export function CreateOfferorUserForm(props: CreateOfferorUserFormProps) {
  return (
    <BaseUserForm
      {...props}
      roleOptions={offerorRoles}
      getDefaultValuesFromEditItem={(item) => ({
        ...defaultUserValues,
        ...item,
        phone: item.phone ?? undefined,
        roles: offerorRoles.filter((role) => item.roles.includes(role.id)),
      })}
      buildPayload={(data) => ({
        ...data,
        roles: data.roles.map((role) => role.id),
        offerorId: props.parentItemId,
      })}
      createAction={createOfferorUserAction}
      editAction={editUserAction}
    />
  )
}
