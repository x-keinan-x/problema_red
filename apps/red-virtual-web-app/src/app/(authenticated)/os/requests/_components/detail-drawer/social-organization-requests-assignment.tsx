'use client'

import { useQueryClient } from '@tanstack/react-query'
import { SocialOrganizationRequestStatus } from 'domain-clean/enums'
import { socialAssistantRoles } from 'domain-clean/role/role-mapping'
import { useState } from 'react'

import { useAlertContext } from 'ui'

import { activateSocialOrganizationRequestAction } from '../../_actions/activate-social-organization-request.action'
import { assignSocialOrganizationAction } from '../../_actions/assign-social-organization.action'
import { SocialAssistantData, useListSocialAssistantsFetcher } from '../../_fetchers/list-social-assistants.fetcher'
import { AssignedAssistantInfo } from './assigned-assistant-info'
import { ReconsiderationForm } from './reconsideration-form'
import { SocialAssistantsTable } from './social-assistants-table'

interface SocialOrganizationRequestsAssignmentProps {
  assignedUser: SocialAssistantData | null
  requestId: string
  status: SocialOrganizationRequestStatus
  onClose: () => void
  loading?: boolean
}

export function SocialOrganizationRequestsAssignment({
  assignedUser,
  requestId,
  status,
  onClose,
  loading,
}: SocialOrganizationRequestsAssignmentProps) {
  const [isAssigning, setIsAssigning] = useState(false)

  const { showSuccess, showError } = useAlertContext()
  const queryClient = useQueryClient()

  const shouldShowConditionalElements = status === 
    SocialOrganizationRequestStatus.REJECTED 
    || status === SocialOrganizationRequestStatus.INACTIVE

  const { data: socialAssistants, isLoading: isLoadingSocialAssistants } = useListSocialAssistantsFetcher(socialAssistantRoles)

  const handleAssignAssistant = async (assistantId: string) => {
    try {
      setIsAssigning(true)
      
      const isCurrentlyAssigned = assignedUser?.id === assistantId
      const newAssignedTo = isCurrentlyAssigned ? null : assistantId
      
      const result = await assignSocialOrganizationAction({
        id: requestId,
        assignedTo: newAssignedTo
      })

      if (result.success) {
        showSuccess(
          isCurrentlyAssigned ? 'Trabajadora desasignada' : 'Trabajadora asignada',
          result.message
        )
        
        queryClient.invalidateQueries({ 
          queryKey: ['get-social-organization-request-detail', requestId] 
        })
      } else {
        showError('Error al asignar trabajadora', result.message)
      }
    } catch {
      showError('Error al asignar trabajadora', 'Ha ocurrido un error inesperado')
    } finally {
      setIsAssigning(false)
    }
  }

  const handleClose = () => {
    onClose()
  }

  const handleActivate = async (data: { reconsiderationReason: string }) => {
    const result = await activateSocialOrganizationRequestAction({
      id: requestId,
      reactivationReason: data.reconsiderationReason,
    })

    if (result.success) {
      showSuccess('Solicitud activada', result.message)
      
      queryClient.invalidateQueries({ 
        queryKey: ['get-social-organization-request-detail', requestId] 
      })
     
      onClose()
    } else {
      showError('Error al activar solicitud', result.message)
    }
  }

  return (
    <>
      <div className="flex min-h-0 flex-col gap-8">
        <AssignedAssistantInfo assignedUser={assignedUser} loading={loading} />
        
        <div className="flex flex-1 flex-col gap-3">
          <SocialAssistantsTable
            socialAssistants={socialAssistants}
            isLoadingSocialAssistants={isLoadingSocialAssistants}
            assignedUser={assignedUser}
            isAssigning={isAssigning}
            onAssignAssistant={handleAssignAssistant}
          />

          {shouldShowConditionalElements && (
            <ReconsiderationForm
              onSubmit={handleActivate}
              onClose={handleClose}
            />
          )}
        </div>
      </div>

    </>
  )
}
