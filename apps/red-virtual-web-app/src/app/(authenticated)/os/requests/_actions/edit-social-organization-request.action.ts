'use server'

import {
  updateSocialOrganizationRequestUseCase,
  UpdateSocialOrganizationRequestParams
} from 'domain-clean/social-organization-request/use-cases/update.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export async function editSocialOrganizationRequestAction(formData: UpdateSocialOrganizationRequestParams) {
  try {
    const user = await getCurrentUserUseCase()
    
    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
      }
    }

    const updatedSocialOrganization = await updateSocialOrganizationRequestUseCase({
      ...formData,
      updatedBy: user.id
    })

    if (!updatedSocialOrganization) {
      return {
        success: false,
        message: 'Error al actualizar la solicitud',
      }
    }

    const message = 'Solicitud actualizada exitosamente'

    return {
      success: true,
      message,
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error interno del servidor',
    }
  }
}
