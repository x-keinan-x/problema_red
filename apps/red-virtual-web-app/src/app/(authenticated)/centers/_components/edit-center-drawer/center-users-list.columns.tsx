import { CellContext } from '@tanstack/react-table'
import { UserStatus } from 'domain-clean/enums'
import { getRoleNames } from 'domain-clean/role/role-mapping'
import { User } from 'domain-clean/user/user.entity'
import { KeyRound, MoreVertical, Pencil, X } from 'lucide-react'

import {
  AccordionDataTableColumnDef,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from 'ui'

import { DrawerMode } from './edit-center-drawer'

interface CenterUsersListColumnsProps {
  mode?: DrawerMode
  onEditUser: (user: User) => void
  onDeleteUser: (user: User) => void
  onResetPassword: (user: User) => void
}

export const getCenterUsersListColumns = ({
  mode,
  onEditUser,
  onDeleteUser,
  onResetPassword,
}: CenterUsersListColumnsProps): AccordionDataTableColumnDef<User>[] => [
  {
    accessorKey: 'fullName',
    header: 'Nombre',
    cell: ({ row }) => {
      const user = row.original
      const fullName = `${user.firstName} ${user.fatherLastName} ${user.motherLastName}`

      return <span className="text-sm">{fullName || '-'}</span>
    },
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => <span className="text-sm">{row.getValue('email') || '-'}</span>,
  },
  {
    accessorKey: 'roles',
    header: 'Roles',
    cell: ({ row }) => {
      const user = row.original

      return <span className="text-sm">{getRoleNames(user.roles) || '-'}</span>
    },
  },
  {
    accessorKey: 'status',
    header: 'Bloqueado',
    cell: ({ row }) => {
      const user = row.original

      return <span className="text-sm">{user.status === UserStatus.ACTIVE ? 'No' : 'Sí'}</span>
    },
  },
  ...(mode !== 'view' ? [{
    id: 'actions',
    header: '',
    cell: ({ row }: CellContext<User, unknown>) => {
      const user = row.original

      return (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="size-8 p-0">
                <MoreVertical className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEditUser(user)}>
                <Pencil className="mr-2 size-4" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onResetPassword(user)}>
                <KeyRound className="mr-2 size-4" />
                Resetear Contraseña
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDeleteUser(user)}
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
