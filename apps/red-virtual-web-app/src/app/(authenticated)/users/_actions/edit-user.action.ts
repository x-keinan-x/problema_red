'use server'

import { editUserUseCase, EditUserUseCaseParams } from 'domain-clean/user/use-cases'

import { getErrorMessage } from '../_utils/get-error-message'

export async function editUserAction(formData: EditUserUseCaseParams) {
  try {
    const user = await editUserUseCase(formData)

    if (!user) {
      return {
        success: false,
        message: 'Error al editar el usuario',
        data: null
      }
    }

    return {
      success: true,
      message: 'Usuario editado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
      data: null
    }
  }
}
