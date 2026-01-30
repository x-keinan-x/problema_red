'use server'

import { changePasswordUseCase } from 'domain-clean/user/use-cases'

export interface ChangePasswordActionParams {
  newPassword: string
}

export async function changePasswordAction(params: ChangePasswordActionParams) {
  try {
    const result = await changePasswordUseCase(params)

    return result
  } catch {
    return {
      success: false,
      message: 'Error interno del servidor',
    }
  }
}
