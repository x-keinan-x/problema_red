import { changeUserPasswordUseCase, verifyResetPasswordTokenUseCase } from 'auth/firebase/use-cases'

export interface ResetPasswordParams {
  token: string
  newPassword: string
}

export interface ResetPasswordResult {
  success: boolean
  message: string
}

export const resetPasswordUseCase = async (
  params: ResetPasswordParams
): Promise<ResetPasswordResult> => {
  const { token, newPassword } = params

  const tokenVerification = await verifyResetPasswordTokenUseCase(token)
  
  if (!tokenVerification || typeof tokenVerification === 'boolean') {
    return {
      success: false,
      message: 'Token de restablecimiento inválido o expirado',
    }
  }

  const { email } = tokenVerification

  try {
    await changeUserPasswordUseCase(email, newPassword)

    return {
      success: true,
      message: 'Contraseña actualizada exitosamente',
    }
  } catch {
    return {
      success: false,
      message: 'Error al actualizar la contraseña',
    }
  }
}
