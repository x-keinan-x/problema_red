import { loginUseCase as loginFirebase } from 'auth/firebase/use-cases'
import { UserRepository } from 'database/repositories'

import { UserStatus } from '../../enums'

export const loginUseCase = async (email: string, password: string) => {
  const userRepository = new UserRepository()

  const userStatus = await userRepository.getStatus(email)

  if (userStatus === UserStatus.INACTIVE) {
    throw new Error('Usuario inactivo')
  }

  const loginResult = await loginFirebase(email, password)

  const user = await userRepository.getByFirebaseUID(loginResult.firebaseUid.uid)

  if (!loginResult.sessionCookie) {
    throw new Error('No se pudo crear la cookie de sesión')
  }

  if (!user) {
    throw new Error('Email o contraseña incorrectos')
  }

  return loginResult
}
