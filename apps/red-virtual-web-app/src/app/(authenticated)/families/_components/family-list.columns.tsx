import { format, parseISO } from 'date-fns'
import { AssignmentModel, Gender } from 'domain-clean/enums'
import { EllipsisVertical, Pencil, Info, Trash2 } from 'lucide-react'
import { assignmentModelTranslation, genderTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type FamilyColumns = {
  id: string
  name: string
  isFood: boolean
  description: string | null
  assignmentModel: AssignmentModel | null
  recoveryRate: number | null
  payrollQuestion: boolean
  requiresSize: boolean
  minAge: number | null
  maxAge: number | null
  gender: Gender | null
  productsCount: number
  updatedAt: string
  updatedBy?: string | null
}

const getMenuData = (
  id: string,
  editButtonHandler?: (id: string) => void,
  infoButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) },
      { label: 'Eliminar', icon: Trash2, onClick: () => deleteButtonHandler?.(id) },
      { label: 'Información', icon: Info, onClick: () => infoButtonHandler?.(id) },
    ],
  },
]

export const getFamilyColumns = (
  editButtonHandler?: (id: string) => void,
  infoButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<FamilyColumns>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Familia',
    size: 200,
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
    id: 'isFood',
    accessorKey: 'isFood',
    header: 'Tipo',
    size: 120,
    cell: ({ getValue }) => {
      const isFood = getValue<boolean>()

      return <div className="w-[120px] text-sm">{isFood ? 'Alimento' : 'No alimento'}</div>
    },
  },
  {
    id: 'description',
    accessorKey: 'description',
    header: 'Descripción',
    size: 250,
    cell: ({ getValue }) => {
      const description = getValue<string | null>()

      return (
        <div className="w-[250px] truncate" title={description || ''}>
          {description || '-'}
        </div>
      )
    },
  },

  {
    id: 'productsCount',
    accessorKey: 'productsCount',
    header: 'N° Productos',
    size: 120,
    cell: ({ getValue }) => {
      const count = getValue<number>()

      return (
        <div className="w-[120px]">
          <button
            className="cursor-pointer text-blue-600 hover:text-blue-800 hover:underline"
            onClick={() => {
              // TODO: Implementar funcionalidad de productos
            }}
          >
            {count}
          </button>
        </div>
      )
    },
  },
  {
    id: 'recoveryRate',
    accessorKey: 'recoveryRate',
    header: 'Tasa Recuperación',
    size: 130,
    cell: ({ getValue }) => {
      const rate = getValue<number | null>()

      const formattedRate = rate != null ? `$${rate}` : '-'

      return <div className="w-[130px] text-sm">{formattedRate}</div>
    },
  },
  {
    id: 'assignmentModel',
    accessorKey: 'assignmentModel',
    header: 'Modelo Asignación',
    size: 150,
    cell: ({ getValue }) => {
      const assignmentModel = getValue<AssignmentModel | null>()

      return (
        <div className="w-[150px] text-sm">
          {assignmentModel ? assignmentModelTranslation[assignmentModel] : '-'}
        </div>
      )
    },
  },
  {
    id: 'payrollQuestion',
    accessorKey: 'payrollQuestion',
    header: 'Pregunta Nómina',
    size: 130,
    cell: ({ getValue }) => {
      const payrollQuestion = getValue<boolean>()

      return <div className="w-[130px] text-sm">{payrollQuestion ? 'Sí' : 'No'}</div>
    },
  },
  {
    id: 'requiresSize',
    accessorKey: 'requiresSize',
    header: 'Requiere Talla',
    size: 120,
    cell: ({ getValue }) => {
      const requiresSize = getValue<boolean>()

      return <div className="w-[120px] text-sm">{requiresSize ? 'Sí' : 'No'}</div>
    },
  },
  {
    id: 'minAge',
    accessorKey: 'minAge',
    header: 'Edad mínima',
    size: 110,
    cell: ({ getValue }) => {
      const v = getValue<number | null>()

      return <div className="w-[110px] text-sm">{v ?? '-'}</div>
    },
  },
  {
    id: 'maxAge',
    accessorKey: 'maxAge',
    header: 'Edad máxima',
    size: 110,
    cell: ({ getValue }) => {
      const v = getValue<number | null>()

      return <div className="w-[110px] text-sm">{v ?? '-'}</div>
    },
  },
  {
    id: 'gender',
    accessorKey: 'gender',
    header: 'Género',
    size: 100,
    cell: ({ getValue }) => {
      const gender = getValue<Gender | null>()

      return <div className="w-[100px] text-sm">{gender ? genderTranslation[gender] : '-'}</div>
    },
  },
  {
    id: 'lastEdition',
    accessorKey: 'updatedAt',
    header: 'Última Edición',
    size: 120,
    cell: ({ row }) => {
      const family = row.original
      const updatedAt = family.updatedAt ? parseISO(family.updatedAt) : undefined
      const formattedDate = updatedAt ? format(updatedAt, 'dd-MM-yyyy') : '-'
      const user = family.updatedBy ?? 'Sistema'

      return (
        <div className="w-[120px] text-sm">
          <div>{formattedDate}</div>
          <div className="text-gray-500">{user}</div>
        </div>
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
      const family = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar
            data={getMenuData(family.id, editButtonHandler, infoButtonHandler, deleteButtonHandler)}
          />
        </div>
      )
    },
  },
]
