import { EntryDispatchGuideStatus } from 'domain-clean/enums'
import { EllipsisVertical, Pencil, Clock, Eye } from 'lucide-react'
import { entryDispatchGuideStatusTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type EntryDispatchGuideColumns = {
  id: string
  guideNumber: number
  guideDate: string
  offerorName: string
  offerorRut: string
  status: EntryDispatchGuideStatus
  offerorCertificateId: string | null
  weight: number
}

const getMenuData = (
  id: string,
  offerorCertificateId: string | null,
  editButtonHandler?: (id: string) => void,
  historyButtonHandler?: () => void,
  downloadCertificateHandler?: (id: string) => void,
  status?: EntryDispatchGuideStatus,
): MenuTriggerData[] => {
  const items = []
  if (status !== EntryDispatchGuideStatus.APPROVED_AND_CLOSED) {
      items.push({ label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) })
    }
  items.push({ label: 'Historial', icon: Clock, onClick: () => historyButtonHandler?.() })
  if (offerorCertificateId) {
    items.push({ label: 'Certificado', icon: Eye, onClick: () => downloadCertificateHandler?.(id) })
  }

  return [
    {
      id: `row-actions-${id}`,
      icon: EllipsisVertical,
      items,
    },
  ]
}

export const getEntryDispatchGuideColumns = (
  downloadCertificateHandler?: (id: string) => void,
  editButtonHandler?: (id: string) => void,
  historyButtonHandler?: () => void,
): DataTableColumnDef<EntryDispatchGuideColumns>[] => [
  {
    id: 'guideNumber',
    accessorKey: 'guideNumber',
    header: 'Nº Guía',
    size: 120,
    cell: ({ getValue }) => {
      const guideNumber = getValue<number>()

      return <div className="w-[120px] text-sm font-medium">{guideNumber}</div>
    },
  },
  {
    id: 'guideDate',
    accessorKey: 'guideDate',
    header: 'Fecha Guía',
    size: 120,
    cell: ({ getValue }) => {
      const guideDate = getValue<string>()

      return <div className="w-[120px] text-sm font-medium">{guideDate}</div>
    },
  },
  {
    id: 'offerorName',
    accessorKey: 'offerorName',
    header: 'Oferente',
    size: 120,
    cell: ({ getValue }) => {
      const offerorName = getValue<number>()

      return <div className="w-[120px] text-sm font-medium">{offerorName}</div>
    },
  },
  {
    id: 'offerorRut',
    accessorKey: 'offerorRut',
    header: 'Rut',
    size: 120,
    cell: ({ getValue }) => {
      const offerorRut = getValue<number>()

      return <div className="w-[120px] text-sm font-medium">{offerorRut}</div>
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const status = getValue<EntryDispatchGuideStatus>()

      return (
        <div className="w-[120px] text-sm font-medium">
          {entryDispatchGuideStatusTranslation[status]}
        </div>
      )
    },
  },
  {
    id: 'weight',
    accessorKey: 'weight',
    header: 'Peso Total (Kg)',
    size: 120,
    cell: ({ getValue }) => {
      const weight = getValue<number>()

      return <div className="w-[120px] text-sm font-medium">{weight}</div>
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
              group.offerorCertificateId,
              editButtonHandler,
              historyButtonHandler,
              downloadCertificateHandler,
              group.status
            )}
          />
        </div>
      )
    },
  },
]
