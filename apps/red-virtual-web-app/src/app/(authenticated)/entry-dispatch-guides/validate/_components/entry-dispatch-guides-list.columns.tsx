import { EllipsisVertical, Clock, Eye, CircleCheck, CircleX, Link } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type EntryDispatchGuideColumns = {
  id: string
  guideNumber: number
  guideDate: string
  offerorRut: string
  offerorLegalName: string
  weight: number
  requiresReissue: string
}

const getMenuData = (
  id: string,
  isStatusEditable?: boolean,
  isLinkable?: boolean,
  detailsButtonHandler?: (id: string) => void,
  linkButtonHandler?: (id: string) => void,
  approveButtonHandler?: (id: string) => void,
  rejectButtonHandler?: (id: string) => void,
  historyButtonHandler?: () => void,
): MenuTriggerData[] => {
  const items = [
    { label: 'Ver Detalle', icon: Eye, onClick: () => detailsButtonHandler?.(id) },
    {
      label: 'Asociar guía reemitida',
      icon: Link,
      onClick: () => linkButtonHandler?.(id),
      requiresLinkable: true,
    },
    {
      label: 'Aprobar Guía',
      icon: CircleCheck,
      onClick: () => approveButtonHandler?.(id),
      requiresEditable: true,
    },
    {
      label: 'Rechazar Guía',
      icon: CircleX,
      onClick: () => rejectButtonHandler?.(id),
      requiresEditable: true,
    },
    { label: 'Histórico', icon: Clock, onClick: () => historyButtonHandler?.() },
  ]

  const filteredItems = items.filter((item) => {
    if (item.requiresEditable && !isStatusEditable) return false
    if (item.requiresLinkable && !isLinkable) return false

    return true
  })

  return [
    {
      id: `row-actions-${id}`,
      icon: EllipsisVertical,
      items: filteredItems,
    },
  ]
}

export const getEntryDispatchGuideColumns = (
  isStatusEditable?: boolean,
  isLinkable?: boolean,
  detailsButtonHandler?: (id: string) => void,
  linkButtonHandler?: (id: string) => void,
  approveButtonHandler?: (id: string) => void,
  rejectButtonHandler?: (id: string) => void,
  historyButtonHandler?: () => void,
): DataTableColumnDef<EntryDispatchGuideColumns>[] => [
  {
    id: 'guideNumber',
    accessorKey: 'guideNumber',
    header: 'Nº Guía',
    size: 120,
    cell: ({ getValue }) => {
      const guideNumber = getValue<number>()

      return <div className="text-sm font-medium">{guideNumber}</div>
    },
  },
  {
    id: 'guideDate',
    accessorKey: 'guideDate',
    header: 'Fecha Guía',
    size: 120,
    cell: ({ getValue }) => {
      const guideDate = getValue<string>()

      return <div className="text-sm font-medium">{guideDate}</div>
    },
  },
  {
    id: 'offerorRut',
    accessorKey: 'offerorRut',
    header: 'Rut Emisor',
    size: 120,
    cell: ({ getValue }) => {
      const offerorRut = getValue<number>()

      return <div className="text-sm font-medium">{offerorRut}</div>
    },
  },
  {
    id: 'offerorLeaglName',
    accessorKey: 'offerorLegalName',
    header: 'Razón emisor',
    size: 120,
    cell: ({ getValue }) => {
      const offerorLegalName = getValue<number>()

      return <div className="text-sm font-medium">{offerorLegalName}</div>
    },
  },
  {
    id: 'weight',
    accessorKey: 'weight',
    header: 'Peso Total (Kg)',
    size: 120,
    cell: ({ getValue }) => {
      const weight = getValue<number>()

      return <div className="text-sm font-medium">{weight}</div>
    },
  },
  {
    id: 'requiresReissue',
    accessorKey: 'requiresReissue',
    header: 'Requiere Reemisión',
    size: 120,
    cell: ({ getValue }) => {
      const requiresReissue = getValue<number>()

      return <div className="text-sm font-medium">{requiresReissue}</div>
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
      const group = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar
            data={getMenuData(
              group.id,
              isStatusEditable,
              isLinkable,
              detailsButtonHandler,
              linkButtonHandler,
              approveButtonHandler,
              rejectButtonHandler,
              historyButtonHandler,
            )}
          />
        </div>
      )
    },
  },
]
