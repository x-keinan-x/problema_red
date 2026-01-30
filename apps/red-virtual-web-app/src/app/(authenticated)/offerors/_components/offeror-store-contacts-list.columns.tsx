import { AccordionDataTableColumnDef } from 'ui'

export type OfferorStoreContactRowData = {
  id: string
  rut: string | null
  firstName: string | null
  fatherLastName: string | null
  motherLastName: string | null
  type: string | null
  role: string | null
  email: string | null
  phone: string | null
  isActive: boolean
}

export const getOfferorStoreContactsListColumns =
  (): AccordionDataTableColumnDef<OfferorStoreContactRowData>[] => [
    {
      accessorKey: 'rut',
      header: 'Rut',
      cell: ({ row }) => <span className="text-sm">{row.getValue('rut') || '—'}</span>,
    },
    {
      accessorFn: (row) => getContactFullName(row),
      header: 'Nombre',
      cell: ({ row }) => <span className="text-sm">{getContactFullName(row.original) || '—'}</span>,
    },
    {
      accessorKey: 'type',
      header: 'Tipo',
      cell: ({ row }) => <span className="text-sm">{row.getValue('type') || '—'}</span>,
    },
    {
      accessorKey: 'role',
      header: 'Cargo',
      cell: ({ row }) => <span className="text-sm">{row.getValue('role') || '—'}</span>,
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => <span className="text-sm">{row.getValue('email') || '—'}</span>,
    },
    {
      accessorKey: 'phone',
      header: 'Teléfono',
      cell: ({ row }) => <span className="text-sm">{row.getValue('phone') || '—'}</span>,
    },
    {
      accessorKey: 'isActive',
      header: 'Activo',
      cell: ({ row }) => <span className="text-sm">{row.getValue('isActive') ? 'Sí' : 'No'}</span>,
    },
  ]

export const getContactsAccordionData = (contact: OfferorStoreContactRowData) => [
  { label: 'Rut', value: contact.rut || '—' },
  {
    label: 'Nombre',
    value: getContactFullName(contact) || '—',
  },
  { label: 'Tipo', value: contact.type || '—' },
  { label: 'Cargo', value: contact.role || '—' },
  { label: 'Email', value: contact.email || '—' },
  { label: 'Teléfono', value: contact.phone || '—' },
  { label: 'Activo', value: contact.isActive ? 'Sí' : 'No' },
]

export const getContactFullName = (contact: OfferorStoreContactRowData): string => {
  return `${contact.firstName || ''} ${contact.fatherLastName || ''} ${contact.motherLastName || ''}`.trim()
}
