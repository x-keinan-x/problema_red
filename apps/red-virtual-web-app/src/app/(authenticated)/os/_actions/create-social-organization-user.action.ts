'use server'

import {
  createSocialOrganizationUserUseCase, CreateSocialOrganizationUserUseCaseParams
} from 'domain-clean/user-social-organization/use-cases'

import { getErrorMessage } from '../../users/_utils/get-error-message'

export interface CreateSocialOrganizationUserActionParams extends CreateSocialOrganizationUserUseCaseParams {}

export async function createSocialOrganizationUserAction(formData: CreateSocialOrganizationUserActionParams) {
  try {
    const user = await createSocialOrganizationUserUseCase(formData)

    if (!user) {
      return {
        success: false,
        message: 'Error al crear el usuario',
        data: null
      }
    }

    return {
      success: true,
      message: 'Usuario creado y asociado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
      data: null
    }
  }
}
