import { OfferorCertificateStatus } from 'domain-clean/enums'
import { EllipsisVertical, Eye, Download } from 'lucide-react'
import { offerorCertificateStatusTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type CertificatesColumns = {
  id: string
  certificateNumber: number
  certificateDate: string
  offerorName: string
  offerorRut: string
  status: OfferorCertificateStatus
  createdByUserName: string
}

const getMenuData = (
  id: string,
  downloadCertificateButtonHandler?: (id: string) => void,
  viewCertificateButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Ver certificado', icon: Eye, onClick: () => viewCertificateButtonHandler?.(id) },
      { label: 'Descargar certificado', icon: Download, onClick: () => downloadCertificateButtonHandler?.(id) },
    ],
  },
]

export const getCertificatesColumns = (
  downloadCertificateButtonHandler?: (id: string) => void,
  viewCertificateButtonHandler?: (id: string) => void,
): DataTableColumnDef<CertificatesColumns>[] => {
  return [
    {
      id: 'certificateNumber',
      accessorKey: 'certificateNumber',
      header: 'Nº Certificado',
      size: 120,
      cell: ({ getValue }) => {
        const certificateNumber = getValue<number>()

        return <div className="w-[120px] text-sm font-medium">{certificateNumber}</div>
      },
    },
    {
      id: 'certificateDate',
      accessorKey: 'certificateDate',
      header: 'Fecha Certificado',
      size: 120,
      cell: ({ getValue }) => {
        const certificateDate = getValue<string>()

        return <div className="w-[120px] text-sm font-medium">{certificateDate}</div>
      },
    },
    {
      id: 'offerorName',
      accessorKey: 'offerorName',
      header: 'Oferente',
      size: 120,
      cell: ({ getValue }) => {
        const offerorName = getValue<string>()

        return <div className="w-[120px] text-sm font-medium">{offerorName}</div>
      },
    },
    {
      id: 'offerorRut',
      accessorKey: 'offerorRut',
      header: 'Rut',
      size: 120,
      cell: ({ getValue }) => {
        const offerorRut = getValue<string>()

        return (
          <div className="w-[120px] text-sm font-medium">
            {offerorRut}
          </div>
        )
      },
    },
    {
      id: 'status',
      accessorKey: 'status',
      header: 'Estado',
      size: 120,
      cell: ({ getValue }) => {
        const status = getValue<OfferorCertificateStatus>()

        return <div className="w-[120px] text-sm font-medium">{offerorCertificateStatusTranslation[status]}</div>
      },
    },
    {
      id: 'createdByUserName',
      accessorKey: 'createdByUserName',
      header: 'Registrado por',
      size: 120,
      cell: ({ getValue }) => {
        const createdByUserName = getValue<string>()

        return <div className="w-[120px] text-sm font-medium">{createdByUserName}</div>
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
            <Menubar data={getMenuData(group.id, downloadCertificateButtonHandler, viewCertificateButtonHandler)} />
          </div>
        )
      },
    },
  ]
}
