'use client'

import { UserStatus } from 'domain-clean/enums'
import { getRoleNames } from 'domain-clean/role/role-mapping'

import { AccordionDataTableColumnDef } from 'ui'

export type OfferorStoreUserRowData = {
  id: string
  email: string
  firstName: string
  fatherLastName: string
  motherLastName: string
  rut: string
  phone?: string | null
  roles: number[]
  status: UserStatus
}

export const getOfferorStoreUsersListColumns =
  (): AccordionDataTableColumnDef<OfferorStoreUserRowData>[] => [
    {
      accessorKey: 'rut',
      header: 'Rut',
      cell: ({ row }) => <span className="text-sm">{row.getValue('rut') || '—'}</span>,
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => <span className="text-sm">{row.getValue('email') || '—'}</span>,
    },
    {
      accessorKey: 'fullName',
      header: 'Nombre Completo',
      cell: ({ row }) => <span className="text-sm">{row.getValue('fullName') || '—'}</span>,
    },
    {
      accessorKey: 'roles',
      header: 'Roles',
      cell: ({ row }) => {
        const roleNames = getRoleNames(row.original.roles)

        return <span className="text-sm">{roleNames || '—'}</span>
      },
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => (
        <span className="text-sm">
          {row.getValue('status') === UserStatus.ACTIVE ? 'Activo' : 'Inactivo'}
        </span>
      ),
    },
  ]

export const getUsersAccordionData = (user: OfferorStoreUserRowData) => [
  { label: 'Rut', value: user.rut || '—' },
  { label: 'Email', value: user.email || '—' },
  { label: 'Nombre', value: user.firstName || '—' },
  { label: 'Apellido Paterno', value: user.fatherLastName || '—' },
  { label: 'Apellido Materno', value: user.motherLastName || '—' },
  { label: 'Teléfono', value: user.phone || '—' },
  { label: 'Roles', value: getRoleNames(user.roles) || '—' },
  { label: 'Estado', value: user.status === UserStatus.ACTIVE ? 'Activo' : 'Inactivo' },
]
