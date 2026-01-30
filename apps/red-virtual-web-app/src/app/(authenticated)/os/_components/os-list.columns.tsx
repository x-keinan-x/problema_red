import { formatRut } from '@abstract-cl/rut-ts'
import { SocialOrganizationStatus } from 'domain-clean/enums'
import { EllipsisVertical, Home, Info, Pencil, Phone, Users } from 'lucide-react'
import { socialOrganizationStatusTranslation } from 'translations'

import { type DataTableColumnDef, Menubar, type MenuTriggerData } from 'ui'
import { cn } from 'ui/lib/utils'

export type SocialOrganizationColumns = {
  id: string
  displayId: number
  nombre: string
  rut: string
  estado: SocialOrganizationStatus
  motivoInactividad: string
  centros: number
  incorporada: string
  descripcion: string
}

const getMenuData = (id: string, infoButtonHandler?: (id: string) => void): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      {
        label: 'Información',
        icon: Info,
        onClick: () => infoButtonHandler?.(id),
      },
      { label: 'Editar', icon: Pencil, href: `/os/edit/${id}` },
      { label: 'Centros', icon: Home, href: `/os/edit/${id}?tab=centers` },
      { label: 'Contactos', icon: Phone, href: `/os/edit/${id}?tab=contacts` },
      { label: 'Usuarios', icon: Users, href: `/os/edit/${id}?tab=users` },
    ],
  },
]

export const getSocialOrganizationColumns = (
  infoButtonHandler?: (id: string) => void,
): DataTableColumnDef<SocialOrganizationColumns>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'N°',
    size: 100,
    meta: { sortBy: 'displayId' },
  },
  {
    id: 'nombre',
    accessorKey: 'nombre',
    header: 'Nombre',
    size: 200,
    meta: { sortBy: 'name' },
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'rut',
    accessorKey: 'rut',
    header: 'RUT',
    size: 140,
    meta: { sortBy: 'rut' },
    cell: ({ getValue }) => {
      const rut = getValue<string>()
      const formattedRut = formatRut(rut) ?? '-'

      return <div className="text-sm">{formattedRut}</div>
    },
  },
  {
    id: 'estado',
    accessorKey: 'estado',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const state = getValue<SocialOrganizationStatus>()

      const isActive =
        state === SocialOrganizationStatus.ENABLED || state === SocialOrganizationStatus.SPONSORING

      return (
        <span
          className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs', {
            'bg-emerald-100 text-emerald-700': isActive,
            'bg-zinc-100 text-zinc-700': !isActive,
          })}
        >
          {socialOrganizationStatusTranslation[state]}
        </span>
      )
    },
  },
  {
    id: 'motivoInactividad',
    accessorKey: 'motivoInactividad',
    header: 'Motivo Inactividad',
    size: 140,
    cell: ({ getValue }) => {
      const motivoInactividad = getValue<string>()

      return <div className="text-sm">{motivoInactividad}</div>
    },
  },
  {
    id: 'centros',
    accessorKey: 'centros',
    header: 'Centros',
    size: 100,
  },
  {
    id: 'incorporada',
    accessorKey: 'incorporada',
    header: 'Incorporada',
    meta: { sortBy: 'inclusionDate' },
    size: 160,
    cell: ({ getValue }) => {
      const formattedDate = getValue<string>()

      return <span>{formattedDate}</span>
    },
  },
  {
    id: 'descripcion',
    accessorKey: 'descripcion',
    header: 'Descripción',
    size: 160,
    cell: ({ getValue }) => {
      const description = getValue<string>()

      return <span>{description}</span>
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
      const id = (row.original as SocialOrganizationColumns).id

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar data={getMenuData(id, infoButtonHandler)} />
        </div>
      )
    },
  },
]
