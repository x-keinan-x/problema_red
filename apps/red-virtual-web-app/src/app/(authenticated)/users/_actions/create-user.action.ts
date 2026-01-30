'use server'

import { createCenterUserUseCase, CreateCenterUserUseCaseParams } from 'domain-clean/user-center'
import { createUserUseCase, CreateUserUseCaseParams } from 'domain-clean/user/use-cases'

import { getErrorMessage } from '../_utils/get-error-message'

export interface CreateUserActionParams extends CreateUserUseCaseParams {
  centerId?: string
}

export async function createUserAction(formData: CreateUserActionParams) {
  try {
    const { centerId, ...userData } = formData

    if (centerId) {
      const centerUserData: CreateCenterUserUseCaseParams = {
        ...userData,
        centerId
      }
      
      const user = await createCenterUserUseCase(centerUserData)

      if (!user) {
        return {
          success: false,
          message: 'Error al crear el usuario',
          data: null
        }
      }

      return {
        success: true,
        message: 'Usuario creado exitosamente',
      }
    }

    const user = await createUserUseCase(userData)

    if (!user) {
      return {
        success: false,
        message: 'Error al crear el usuario',
        data: null
      }
    }

    return {
      success: true,
      message: 'Usuario creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
      data: null
    }
  }
}
