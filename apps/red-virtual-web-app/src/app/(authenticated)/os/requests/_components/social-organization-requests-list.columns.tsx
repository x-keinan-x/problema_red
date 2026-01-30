import { formatRut } from '@abstract-cl/rut-ts'
import { format } from 'date-fns'
import { SocialOrganizationRequestStatus } from 'domain-clean/enums'
import { Eye } from 'lucide-react'
import { socialOrganizationRequestStatusTranslation } from 'translations'

import { Button, DataTableColumnDef } from 'ui'

export type SocialOrganizationRequest = {
  id: string
  requestNumber: number
  status: SocialOrganizationRequestStatus
  applicantFullName: string
  applicantRut: string
  socialOrganizationRut: string
  socialOrganizationName: string
  assignedToName?: string
  createdAt: string
}

export const getSocialOrganizationRequestColumns = (
  handleShowDetail?: (id: string) => void,
): DataTableColumnDef<SocialOrganizationRequest>[] => [
  {
    id: 'requestNumber',
    accessorKey: 'requestNumber',
    header: 'N° Solicitud',
    size: 100,
    cell: ({ getValue }) => {
      const requestNumber = getValue<string>()

      return (
        <div className="w-[80px] truncate" title={requestNumber}>
          {requestNumber}
        </div>
      )
    },
  },
  {
    id: 'applicantRut',
    accessorKey: 'applicantRut',
    header: 'Rut Solicitante',
    size: 160,
    cell: ({ getValue }) => {
      const applicantRut = getValue<string>()
      const formattedRut = formatRut(applicantRut) ?? '-'

      return <div className="text-sm">{formattedRut}</div>
    },
  },
  {
    id: 'applicantFullName',
    accessorKey: 'applicantFullName',
    header: 'Solicitante',
    size: 200,
    cell: ({ getValue }) => {
      const applicantFullName = getValue<string>()

      return (
        <div className="w-[120px] truncate" title={applicantFullName}>
          {applicantFullName}
        </div>
      )
    },
  },
  {
    id: 'socialOrganizationRut',
    accessorKey: 'socialOrganizationRut',
    header: 'Rut Org Social',
    size: 160,
    cell: ({ getValue }) => {
      const socialOrganizationRut = getValue<string>()
      const formattedRut = formatRut(socialOrganizationRut) ?? '-'

      return <div className="text-sm">{formattedRut}</div>
    },
  },
  {
    id: 'socialOrganizationName',
    accessorKey: 'socialOrganizationName',
    header: 'Razón Social',
    size: 200,
    cell: ({ getValue }) => {
      const socialOrganizationName = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={socialOrganizationName}>
          {socialOrganizationName}
        </div>
      )
    },
  },
  {
    id: 'assignedToName',
    accessorKey: 'assignedToName',
    header: 'Trabajadora Social',
    size: 150,
    cell: ({ getValue }) => {
      const assignedToName = getValue<string>()

      return (
        <div className="w-[100px] truncate" title={assignedToName || 'Sin asignar'}>
          {assignedToName || 'Sin asignar'}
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
      const state = getValue<SocialOrganizationRequestStatus>()

      return <div className="text-sm">{socialOrganizationRequestStatusTranslation[state]}</div>
    },
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Fecha Registro',
    size: 180,
    cell: ({ getValue }) => {
      const dateString = getValue<string>()
      const formattedDate = format(new Date(dateString), 'dd-MM-yyyy')

      return <span>{formattedDate}</span>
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
      const id = (row.original as SocialOrganizationRequest).id

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center pr-5">
          <Button
            icon={<Eye />}
            className="text-secondary-foreground"
            variant="link"
            onClick={() => handleShowDetail?.(id)}
          />
        </div>
      )
    },
  },
]
