import { formatRut } from '@abstract-cl/rut-ts'
import { Priority } from 'domain-clean/enums'
import { EllipsisVertical, UserPlus } from 'lucide-react'
import { priorityTranslation } from 'translations/enums'

import { Menubar, MenuTriggerData, type DataTableColumnDef } from 'ui'

export type SupervisionPlanningColumns = {
  id: string
  supervisionVisitId: string
  socialOrganizationRut: string
  socialOrganizationLegalName: string
  centerName: string
  description: string
  priority: Priority
  dateLastSupervision: string
}

const getMenuData = (
  supervisionVisitId: string,
  socialWorkerButtonHandler?: (supervisionVisitId: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${supervisionVisitId}`,
    icon: EllipsisVertical,
    items: [
      {
        label: 'Asignar Trabajadora social',
        icon: UserPlus,
        onClick: () => {
          socialWorkerButtonHandler?.(supervisionVisitId)
        },
      },
    ],
  },
]

export const getSupervisionPlanningColumns = (
  socialWorkerButtonHandler?: (id: string) => void,
): DataTableColumnDef<SupervisionPlanningColumns>[] => [
  {
    id: 'socialOrganizationRut',
    accessorKey: 'socialOrganizationRut',
    header: 'Rut',
    size: 140,
    meta: { sortBy: 'socialOrganizationRut' },
    cell: ({ getValue }) => {
      const rut = getValue<string>()
      const formattedRut = formatRut(rut) ?? '—'

      return <div className="text-sm">{formattedRut}</div>
    },
  },
  {
    id: 'socialOrganizationLegalName',
    accessorKey: 'socialOrganizationLegalName',
    header: 'Razón Social',
    size: 300,
    cell: ({ getValue }) => {
      const legalName = getValue<string>()

      return (
        <div className="w-[300px] whitespace-break-spaces" title={legalName}>
          {legalName}
        </div>
      )
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Nombre',
    size: 200,
    cell: ({ getValue }) => {
      const centerName = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={centerName}>
          {centerName}
        </div>
      )
    },
  },
  {
    id: 'description',
    accessorKey: 'description',
    header: 'Descripción',
    size: 200,
    cell: ({ getValue }) => {
      const description = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={description}>
          {description}
        </div>
      )
    },
  },
  {
    id: 'dateLastSupervision',
    accessorKey: 'dateLastSupervision',
    header: 'Fecha última supervisión',
    size: 180,
    meta: { sortBy: 'dateLastSupervision' },
    cell: ({ getValue }) => {
      const dateLastSupervision = getValue<string>()
      const date = dateLastSupervision ? new Date(dateLastSupervision) : null

      const formattedDate =
        date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString('es-CL') : '—'

      return <div>{formattedDate}</div>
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
    accessorKey: 'acciones',
    header: '',
    size: 48,
    enableSorting: false,
    enableHiding: false,
    meta: { sticky: 'right', stickyOffset: 0 },
    cell: ({ row }) => {
      const { supervisionVisitId } = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar data={getMenuData(supervisionVisitId, socialWorkerButtonHandler)} />
        </div>
      )
    },
  },
]
