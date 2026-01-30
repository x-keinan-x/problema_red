import { UserStatus } from 'domain-clean/enums'
import { Eye } from 'lucide-react'
import { userStatusTranslation } from 'translations'

import { DataTableColumnDef, Button } from 'ui'

export type UserColumns = {
  id: string
  firstName: string
  fatherLastName: string
  motherLastName: string
  rut: string
  email: string
  status: UserStatus
}

export const getUserColumns = (onViewUser: (user: UserColumns) => void): DataTableColumnDef<UserColumns>[] => [
  { id: 'rut', accessorKey: 'rut', header: 'RUT', size: 300 },
  { id: 'firstName', accessorKey: 'firstName', header: 'Nombre', size: 300 },
  { id: 'fatherLastName', accessorKey: 'fatherLastName', header: 'Apellido Paterno', size: 300 },
  { id: 'motherLastName', accessorKey: 'motherLastName', header: 'Apellido Materno', size: 300 },
  { id: 'email', accessorKey: 'email', header: 'Email', size: 300 },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 300,
    cell: ({ getValue }) => {
      const state = getValue<UserStatus>()

      return (
        <span
          className={
            state === UserStatus.ACTIVE
              ? 'inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700'
              : 'inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700'
          }
        >
          {userStatusTranslation[state]}
        </span>
      )
    },
  },
  {
    accessorKey: 'acciones',
    header: '',
    size: 48,
    enableSorting: false,
    enableHiding: false,
    meta: { sticky: 'right', stickyOffset: 0 },
    cell: ({ row }) => {
      const user = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewUser(user)}
            className="size-8 p-0"
          >
            <Eye size={20} />
          </Button>
        </div>
      )
    },
  },
]
