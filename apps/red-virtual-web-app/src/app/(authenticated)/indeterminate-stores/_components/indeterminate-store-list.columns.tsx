import { Plus, X, EllipsisVertical } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

import { CreateOfferorStoreSchema } from '../../offerors/_components/forms/create-offeror-store-schema'

export type IndetemrinateStore = {
  id: string
  name: string
  internalCode: number
  offerorName: string
  indeterminateReason: string
  offerorId: string
}

const getMenuData = (
  id: string,
  offerorId: string,
  defaultValues: Partial<CreateOfferorStoreSchema>,
  createButtonHandler?: (
    id: string,
    offerorId: string,
    defaultValues: Partial<CreateOfferorStoreSchema>,
  ) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      {
        label: 'Crear',
        icon: Plus,
        onClick: () => createButtonHandler?.(id, offerorId, defaultValues),
      },
      { label: 'Eliminar', icon: X, onClick: () => deleteButtonHandler?.(id) },
    ],
  },
]

export const getIndeterminateStoreColumns = (
  createButtonHandler?: (
    id: string,
    offerorId: string,
    defaultValues: Partial<CreateOfferorStoreSchema>,
  ) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<IndetemrinateStore>[] => [
  {
    id: 'offerorName',
    accessorKey: 'offerorName',
    header: 'Oferentes',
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
    id: 'internalCode',
    accessorKey: 'internalCode',
    header: 'N° Local',
    size: 100,
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Local',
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
    id: 'indeterminateReason',
    accessorKey: 'indeterminateReason',
    header: 'Observaciones',
    size: 100,
  },
  {
    accessorKey: 'acciones',
    header: '',
    size: 48,
    enableSorting: false,
    enableHiding: false,
    meta: { sticky: 'right', stickyOffset: 0 },
    cell: ({ row }) => {
      const id = row.original.id
      const offerorId = row.original.offerorId
      const defaultValues = {
        name: row.original.name,
        internalCode: row.original.internalCode,
      }

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar
            data={getMenuData(
              id,
              offerorId,
              defaultValues,
              createButtonHandler,
              deleteButtonHandler,
            )}
          />
        </div>
      )
    },
  },
]
