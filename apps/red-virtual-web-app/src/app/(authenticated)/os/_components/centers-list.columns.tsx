import { CenterStatus, Priority } from 'domain-clean/enums'
import { Package, EllipsisVertical, Info, Phone, Users, Utensils, Warehouse } from 'lucide-react'
import { centerStatusTranslation, priorityTranslation } from 'translations'

import { Button, DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

import { CenterListItem } from '../_utils/centers-data-to-row-information'

const getMenuData = (
  id: string, 
  tabButtonHandler?: (id: string, tab: string) => void
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Información', icon: Info, onClick: () => tabButtonHandler?.(id, 'information') },
      { label: 'Raciones', icon: Utensils, onClick: () => tabButtonHandler?.(id, 'beneficiaries') },
      { label: 'Contactos', icon: Phone, onClick: () => tabButtonHandler?.(id, 'contacts') },
      { label: 'Usuarios', icon: Users, onClick: () => tabButtonHandler?.(id, 'users') },
      { label: 'No alimentos', icon: Package, onClick: () => tabButtonHandler?.(id, 'no-food') },
      { label: 'Inventario', icon: Warehouse, onClick: () => tabButtonHandler?.(id, 'inventory') },
    ],
  },
]

export const getCentersColumns = (
  tabButtonHandler?: (id: string, tab: string) => void,
): DataTableColumnDef<CenterListItem>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre Centro',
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
    id: 'fullAddress',
    accessorKey: 'fullAddress',
    header: 'Dirección',
    size: 300,
    cell: ({ getValue }) => {
      const address = getValue<string | null>()

      return (
        <div className="w-[300px] truncate" title={address || ''}>
          {address || '-'}
        </div>
      )
    },
  },
  {
    id: 'priority',
    accessorKey: 'priority',
    header: 'Prioridad',
    size: 120,
    cell: ({ getValue }) => {
      const priority = getValue<Priority>()
      const translatedPriority = priorityTranslation[priority]

      return (
        <div className="w-[120px] truncate" title={translatedPriority}>
          {translatedPriority}
        </div>
      )
    },
  },
  {
    id: 'contactCount',
    accessorKey: 'contactCount',
    header: 'Contactos',
    size: 100,
    cell: ({ getValue }) => {
      const contacts = getValue<number>()

      return (
        <Button
          className="text-sm text-blue-600"
          variant="link"
          onClick={() => {
            // TODO: Implementar funcionalidad de administrar raciones
          }}
        >
          {contacts}
        </Button>
      )
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const status = getValue<CenterStatus>()

      return <span>{centerStatusTranslation[status]}</span>
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const center = row.original

      return <Menubar data={getMenuData(center.id, tabButtonHandler)} />
    },
    size: 50,
  },
]
