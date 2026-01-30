'use server'

import { SocialOrganizationRequestStatus, SocialOrganizationRequestRejectionReason } from 'domain-clean/enums'
import {
  updateSocialOrganizationRequestUseCase,
  UpdateSocialOrganizationRequestParams
} from 'domain-clean/social-organization-request/use-cases/update.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export interface UpdateSocialOrganizationRequestStatusParams {
  requestId: string
  status?: SocialOrganizationRequestStatus
  rejectionReason?: SocialOrganizationRequestRejectionReason | null
  observations?: string | null
}

export async function updateSocialOrganizationRequestStatusAction(params: UpdateSocialOrganizationRequestStatusParams) {
  try {
    if (!params.status) {
      return {
        success: false,
        message: 'Debe seleccionar un estado',
      }
    }

    if (params.status === SocialOrganizationRequestStatus.REJECTED) {
      if (!params.rejectionReason) {
        return {
          success: false,
          message: 'Debe seleccionar un motivo de rechazo',
        }
      }

      if (!params.observations?.trim()) {
        return {
          success: false,
          message: 'Debe ingresar observaciones para rechazar',
        }
      }
    }

    const user = await getCurrentUserUseCase()
    
    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
      }
    }

    const updateParams: UpdateSocialOrganizationRequestParams = {
      id: params.requestId,
      status: params.status,
      rejectionReason: params.rejectionReason || undefined,
      observations: params.observations || undefined,
      updatedBy: user.id,
    }

    const updatedSocialOrganization = await updateSocialOrganizationRequestUseCase(updateParams)

    if (!updatedSocialOrganization) {
      return {
        success: false,
        message: 'Error al actualizar la solicitud',
      }
    }

    return {
      success: true,
      message: 'Solicitud actualizada exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error interno del servidor',
    }
  }
}
