'use client'

import { SocialOrganizationRequestStatus } from 'domain-clean/enums'
import { Eye, X } from 'lucide-react'
import { socialOrganizationRequestStatusTranslation } from 'translations'

import { Drawer, DrawerContent, Button, H1, DrawerHeader, DrawerClose, NavigationTab, DataSection } from 'ui'

import { SocialAssistantData } from '../../_fetchers/list-social-assistants.fetcher'
import { GetSocialOrganizationRequestDetailResponse } from '../../_fetchers/use-get-social-organization-request-detail.fetcher'
import { SocialOrganizationRequestsAssignment } from './social-organization-requests-assignment'
import { SocialOrganizationRequestsDetailDocuments } from './social-organization-requests-detail-documents'
import { SocialOrganizationRequestsDetailHistory } from './social-organization-requests-detail-history'
import { SocialOrganizationRequestsDetailInformation } from './social-organization-requests-detail-information'
import { SocialOrganizationRequestsObservations } from './social-organization-requests-observations'

interface SocialOrganizationRequestsDetailDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  requestData: {
    id: string
    sections: DataSection[]
    status: SocialOrganizationRequestStatus
    number: string
    assignedUser: SocialAssistantData | null
  }
  socialOrganizationRequestData?: GetSocialOrganizationRequestDetailResponse
  socialOrganizationRequestId?: string
  loading?: boolean
  onEditSuccess?: () => void
  onObservationsSuccess?: () => void
}

export function SocialOrganizationRequestsDetailDrawer({
  open,
  onOpenChange,
  requestData,
  socialOrganizationRequestId,
  loading,
  socialOrganizationRequestData,
  onEditSuccess,
  onObservationsSuccess,
}: SocialOrganizationRequestsDetailDrawerProps) {
  const tabs = [
    {
      value: 'information',
      label: 'Información',
      content: (
        <SocialOrganizationRequestsDetailInformation
          sections={requestData.sections}
          requestStatus={socialOrganizationRequestStatusTranslation[requestData.status]}
          requestNumber={requestData.number}
          loading={loading}
          socialOrganizationRequestData={socialOrganizationRequestData}
          onEditSuccess={onEditSuccess}
        />
      ),
    },
    {
      value: 'documents',
      label: 'Documentos',
      content: <SocialOrganizationRequestsDetailDocuments socialOrganizationRequestId={socialOrganizationRequestId || ''} />,
    },
    {
      value: 'socialAssistant',
      label: 'Trabajadora Social',
      content: (
        <SocialOrganizationRequestsAssignment
          assignedUser={requestData.assignedUser}
          requestId={requestData.id}
          status={requestData.status}
          onClose={() => onOpenChange(false)}
          loading={loading}
        />
      ),
    },
    {
      value: 'history',
      label: 'Histórico',
      content: (
        <SocialOrganizationRequestsDetailHistory
          requestId={requestData.id}
          loading={loading}
        />
      ),
    },
    {
      value: 'observations',
      label: 'Observaciones',
      content: (
        <SocialOrganizationRequestsObservations
          requestId={requestData.id}
          currentStatus={requestData.status}
          defaultRejectionReason={socialOrganizationRequestData?.rejectionReason}
          defaultObservations={socialOrganizationRequestData?.observations}
          onSuccess={onObservationsSuccess}
        />
      ),
    },
  ]

  return (
    <Drawer direction="right" open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="flex h-screen gap-4 rounded-l-xl px-5 pb-14 pt-5">
        <DrawerHeader>
          <div className="flex flex-row justify-between">
            <div className="flex flex-row items-center gap-2">
              <Eye size={20} />
              <H1 className="text-lg font-semibold">Ficha Postulación Organización Social</H1>
            </div>
            <DrawerClose asChild>
              <Button variant="link">
                <X size={20} />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto">
          <NavigationTab tabs={tabs} defaultValue="information" />
        </div>
      </DrawerContent>
    </Drawer>
  )
}
