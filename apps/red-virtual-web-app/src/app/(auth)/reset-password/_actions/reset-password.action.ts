'use server'

import { resetPasswordUseCase } from 'domain-clean/user/use-cases'

export interface ResetPasswordActionParams {
  token: string
  newPassword: string
}

export async function resetPasswordAction(params: ResetPasswordActionParams) {
  try {
    const { token, newPassword } = params
    
    const result = await resetPasswordUseCase({
      token,
      newPassword,
    })

    return result
  } catch {
    return {
      success: false,
      message: 'Error interno del servidor',
    }
  }
}
