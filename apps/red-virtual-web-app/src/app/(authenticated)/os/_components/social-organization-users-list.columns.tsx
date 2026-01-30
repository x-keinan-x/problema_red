'use client'

import { UserStatus } from 'domain-clean/enums'
import { getRoleNames } from 'domain-clean/role/role-mapping'
import { userStatusTranslation } from 'translations'

import { AccordionDataTableColumnDef } from 'ui'

export type SocialOrganizationUserRowData = {
  id: string
  email: string
  firstName: string
  lastName: string
  rut: string
  phone?: string | null
  roles: number[]
  status: string
}

export const getSocialOrganizationUsersListColumns =
  (): AccordionDataTableColumnDef<SocialOrganizationUserRowData>[] => [
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => <span className="text-sm">{row.getValue('email') || '-'}</span>,
    },
    {
      accessorKey: 'firstName',
      header: 'Nombre',
      cell: ({ row }) => <span className="text-sm">{row.getValue('firstName') || '-'}</span>,
    },
    {
      accessorKey: 'lastName',
      header: 'Apellido',
      cell: ({ row }) => <span className="text-sm">{row.getValue('lastName') || '-'}</span>,
    },
    {
      accessorKey: 'roles',
      header: 'Roles',
      cell: ({ row }) => {
        const roles = row.getValue<number[]>('roles')
        const roleNames = getRoleNames(roles)

        return <span className="text-sm">{roleNames || '-'}</span>
      },
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => {
        const status = row.getValue<UserStatus>('status')

        return <span className="text-sm">{userStatusTranslation[status]}</span>
      },
    },
  ]

export const getUsersAccordionData = (user: SocialOrganizationUserRowData) => [
  { label: 'Email', value: user.email || '-' },
  { label: 'Nombre Completo', value: `${user.firstName} ${user.lastName}`.trim() || '-' },
  { label: 'Rut', value: user.rut || '-' },
  { label: 'Teléfono', value: user.phone || '-' },
  { label: 'Roles', value: getRoleNames(user.roles) || '-' },
  { label: 'Estado', value: user.status === UserStatus.ACTIVE ? 'Activo' : 'Inactivo' },
]
