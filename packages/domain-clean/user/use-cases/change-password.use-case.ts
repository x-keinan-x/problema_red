import { changeUserPasswordUseCase } from 'auth/firebase/use-cases'

import { UserStatus } from '../../enums'
import { getCurrentUserUseCase } from './get-current-user.use-case'
import { updateUserUseCase } from './update.use-case'

export interface ChangePasswordParams {
  newPassword: string
}

export interface ChangePasswordResult {
  success: boolean
  message: string
}

export const changePasswordUseCase = async (
  params: ChangePasswordParams
): Promise<ChangePasswordResult> => {
  const { newPassword } = params

  const currentUser = await getCurrentUserUseCase()

  const { email } = currentUser

  try {
    await changeUserPasswordUseCase(email, newPassword)

    await updateUserUseCase(currentUser.id, {
      status: UserStatus.ACTIVE,
    })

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
