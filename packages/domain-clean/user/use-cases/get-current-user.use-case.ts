import { getCurrentUserUseCase as getFirebaseCurrentUser } from 'auth/firebase/use-cases'
import { UserRepository } from 'database/repositories'

export const getCurrentUserUseCase = async () => {
  const { currentUser, error } = await getFirebaseCurrentUser()

  if (error || !currentUser) {
    throw new Error(error || 'Usuario no encontrado')
  }

  const userRepository = new UserRepository()
  const user = await userRepository.getByFirebaseUID(currentUser.uid)

  if (!user) {
    throw new Error('Usuario no encontrado en base de datos')
  }

  return user
}
