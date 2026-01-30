'use client'

import { AccordionDataTableColumnDef } from 'ui'

export type SocialOrganizationContactRowData = {
  id: string
  rut: string | null
  firstName: string | null
  fatherLastName: string | null
  motherLastName: string | null
  fullName: string
  type: string | null
  role: string | null
  email: string | null
  phone: string | null
  isActive: boolean
}

export const getSocialOrganizationContactsListColumns = (): AccordionDataTableColumnDef<SocialOrganizationContactRowData>[] => [
  {
    accessorKey: 'rut',
    header: 'Rut',
    cell: ({ row }) => <span className="text-sm">{row.getValue('rut') || '-'}</span>,
  },
  {
    accessorKey: 'fullName',
    header: 'Nombre',
    cell: ({ row }) => <span className="text-sm">{row.getValue('fullName') || '-'}</span>,
  },
  {
    accessorKey: 'type',
    header: 'Tipo',
    cell: ({ row }) => <span className="text-sm">{row.getValue('type') || '-'}</span>,
  },
  {
    accessorKey: 'role',
    header: 'Cargo',
    cell: ({ row }) => <span className="text-sm">{row.getValue('role') || '-'}</span>,
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => <span className="text-sm">{row.getValue('email') || '-'}</span>,
  },
  {
    accessorKey: 'phone',
    header: 'Teléfono',
    cell: ({ row }) => <span className="text-sm">{row.getValue('phone') || '-'}</span>,
  },
  {
    accessorKey: 'isActive',
    header: 'Activo',
    cell: ({ row }) => (
      <span className="text-sm">
        {row.getValue('isActive') ? 'Sí' : 'No'}
      </span>
    ),
  },
]

export const getContactsAccordionData = (contact: SocialOrganizationContactRowData) => [
  { label: 'Rut', value: contact.rut || '-' },
  { label: 'Nombre', value: contact.fullName || '-' },
  { label: 'Tipo', value: contact.type || '-' },
  { label: 'Cargo', value: contact.role || '-' },
  { label: 'Email', value: contact.email || '-' },
  { label: 'Teléfono', value: contact.phone || '-' },
  { label: 'Vigente', value: contact.isActive ? 'Sí' : 'No' },
]
