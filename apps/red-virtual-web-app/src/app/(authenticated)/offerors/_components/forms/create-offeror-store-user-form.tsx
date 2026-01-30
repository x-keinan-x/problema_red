'use client'

import { offerorStoreRoles } from 'domain-clean/role/role-mapping'

import { createOfferorStoreUserAction } from '../../_actions/create-offeror-store-user.action'
import { editUserAction } from '../../../users/_actions/edit-user.action'
import {
  CreateUserSchema,
  defaultUserValues,
} from '../../../users/_components/forms/create-user-schema'
import { OfferorStoreUserRowData } from '../offeror-store-users-list.columns'
import { BaseUserForm } from './base-user-form'

interface CreateOfferorStoreUserFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreateUserSchema) => void
  editItem?: OfferorStoreUserRowData | null
  isEditMode?: boolean
  parentItemId: string
}

export function CreateOfferorStoreUserForm(props: CreateOfferorStoreUserFormProps) {
  return (
    <BaseUserForm
      {...props}
      roleOptions={offerorStoreRoles}
      getDefaultValuesFromEditItem={(item) => ({
        ...defaultUserValues,
        ...item,
        phone: item.phone ?? undefined,
        roles: offerorStoreRoles.filter((role) => item.roles.includes(role.id)),
      })}
      buildPayload={(data) => ({
        ...data,
        roles: data.roles.map((role) => role.id),
        offerorStoreId: props.parentItemId,
      })}
      createAction={createOfferorStoreUserAction}
      editAction={editUserAction}
    />
  )
}
