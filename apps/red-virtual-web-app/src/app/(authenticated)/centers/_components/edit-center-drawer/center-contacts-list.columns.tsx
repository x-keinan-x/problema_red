import { CellContext } from '@tanstack/react-table'
import { MoreVertical, Pencil, X } from 'lucide-react'

import {
  AccordionDataTableColumnDef,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from 'ui'

import { DrawerMode } from './edit-center-drawer'

export interface CenterContactData {
  id: string
  rut: string
  fullName: string
  type: string
  role: string
  email: string
  phone: string
  isActive: boolean
}

interface CenterContactsListColumnsProps {
  mode?: DrawerMode
  onEditContact: (contact: CenterContactData) => void
  onDeleteContact: (contact: CenterContactData) => void
}

export const getCenterContactsListColumns = ({
  mode,
  onEditContact,
  onDeleteContact,
}: CenterContactsListColumnsProps): AccordionDataTableColumnDef<CenterContactData>[] => [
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
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => <span className="text-sm">{row.getValue('email') || '-'}</span>,
  },
  {
    accessorKey: 'phone',
    header: 'Teléfono',
    cell: ({ row }) => <span className="text-sm">{row.getValue('phone') || '-'}</span>,
  },
  ...(mode !== 'view' ? [{
    id: 'actions',
    header: '',
    cell: ({ row }: CellContext<CenterContactData, unknown>) => {
      const contact = row.original

      return (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="size-8 p-0">
                <MoreVertical className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEditContact(contact)}>
                <Pencil className="mr-2 size-4" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDeleteContact(contact)}
              >
                <X className="mr-2 size-4" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )
    },
  }] : []),
]
