import { CenterStatus, Priority } from 'domain-clean/enums'
import { Info, EllipsisVertical, Pencil, Eye } from 'lucide-react'
import { centerStatusTranslation, priorityTranslation, booleanToText } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'
import { cn } from 'ui/lib/utils'

export type CenterColumns = {
  socialOrganizationId: string
  centerId: string
  centerDisplayId: number
  socialOrganizationLegalName: string
  socialOrganizationName: string
  centerName: string
  description: string | null
  deliveryType: string
  acceptsSeals: boolean
  appliesOverstock: boolean
  priority: Priority
  status: CenterStatus
}

const getMenuData = (
  id: string,
  infoButtonHandler?: (id: string) => void,
  editButtonHandler?: (id: string) => void,
  viewButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Información', icon: Info, onClick: () => infoButtonHandler?.(id) },
      { label: 'Ver', icon: Eye, onClick: () => viewButtonHandler?.(id) },
      { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) },
    ],
  },
]

export const getCenterColumns = (
  infoButtonHandler?: (id: string) => void,
  editButtonHandler?: (id: string) => void,
  viewButtonHandler?: (id: string) => void,
): DataTableColumnDef<CenterColumns>[] => [
  {
    id: 'socialOrganizationId',
    accessorKey: 'socialOrganizationId',
    header: 'N° OS',
    size: 100,
    meta: { sortBy: 'socialOrganizationDisplayId' },
    cell: ({ getValue }) => <div>{getValue<string>()}</div>,
  },
  {
    id: 'centerDisplayId',
    accessorKey: 'centerDisplayId',
    meta: { sortBy: 'displayId' },
    header: 'N° Centro',
    size: 100,
    cell: ({ getValue }) => <div>{getValue<number>()}</div>,
  },
  {
    id: 'socialOrganizationLegalName',
    accessorKey: 'socialOrganizationLegalName',
    meta: { sortBy: 'socialOrganizationLegalName' },
    header: 'Razón Social',
    size: 100,
    cell: ({ getValue }) => <div>{getValue<string>()}</div>,
  },
  {
    id: 'socialOrganizationName',
    accessorKey: 'socialOrganizationName',
    header: 'Org. Social',
    meta: { sortBy: 'socialOrganizationName' },
    size: 100,
    cell: ({ getValue }) => <div>{getValue<string>()}</div>,
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    meta: { sortBy: 'name' },
    size: 100,
    cell: ({ getValue }) => <div>{getValue<string>()}</div>,
  },
  {
    id: 'description',
    accessorKey: 'description',
    header: 'Descripción',
    meta: { sortBy: 'description' },
    size: 150,
    cell: ({ getValue }) => {
      const description = getValue<string | null>()

      return <div>{description || '-'}</div>
    },
  },
  {
    id: 'deliveryType',
    accessorKey: 'deliveryType',
    header: 'Tipo de Entrega',
    size: 120,
    cell: ({ getValue }) => {
      const deliveryType = getValue<string>()

      return <span>{deliveryType}</span>
    },
  },
  {
    id: 'acceptsSeals',
    accessorKey: 'acceptsSeals',
    header: 'Acepta Sellos',
    size: 100,
    cell: ({ getValue }) => {
      const acceptsSeals = getValue<boolean>()

      return <span>{booleanToText(acceptsSeals)}</span>
    },
  },
  {
    id: 'appliesOverstock',
    accessorKey: 'appliesOverstock',
    header: 'Aplica Sobrestock',
    size: 120,
    cell: ({ getValue }) => {
      const appliesOverstock = getValue<boolean>()

      return <span>{booleanToText(appliesOverstock)}</span>
    },
  },
  {
    id: 'priority',
    accessorKey: 'priority',
    header: 'Prioridad',
    size: 100,
    cell: ({ getValue }) => {
      const priority = getValue<Priority>()

      return <span>{priorityTranslation[priority]}</span>
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const state = getValue<CenterStatus>()

      return (
        <span
          className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs', {
            'bg-emerald-100 text-emerald-700': CenterStatus.ACTIVE === state,
            'bg-zinc-100 text-zinc-700': CenterStatus.INACTIVE === state,
            'bg-red-100 text-red-700': CenterStatus.SUSPENDED === state,
          })}
        >
          {centerStatusTranslation[state]}
        </span>
      )
    },
  },
  {
    id: 'acciones',
    accessorKey: 'acciones',
    header: '',
    size: 48,
    enableSorting: false,
    enableHiding: false,
    meta: { sticky: 'right', stickyOffset: 0 },
    cell: ({ row }) => {
      const id = row.original.centerId

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar
            data={getMenuData(id, infoButtonHandler, editButtonHandler, viewButtonHandler)}
          />
        </div>
      )
    },
  },
]
