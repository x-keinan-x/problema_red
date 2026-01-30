'use server'

import { SocialOrganizationRequestInput } from 'database/schema'
import { createSocialOrganizationRequestUseCase } from 'domain-clean/social-organization-request/use-cases/create.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export async function createSocialOrganizationRequestAction(data: SocialOrganizationRequestInput) {
  try {
    const user = await getCurrentUserUseCase()
    
    if (!user) {
      return { success: false, message: 'Usuario no encontrado', data: null }
    }

    const result = await createSocialOrganizationRequestUseCase(data, user.id)

    if (!result) {
      return { success: false, message: 'Error al crear la solicitud', data: null }
    }

    return { success: true, message: 'Solicitud creada exitosamente', data: result }
  } catch (error) {
    if (error instanceof Error && error.message === 'SOCIAL_ORGANIZATION_ALREADY_EXISTS') {
      return {
        success: false,
        error: 'SOCIAL_ORGANIZATION_ALREADY_EXISTS',
        message: 'Una organización social con este RUT ya existe',
      }
    }

    return {
      success: false,
      error: 'UNKNOWN_ERROR',
      message: 'Ocurrió un error inesperado',
    }
  }
}
