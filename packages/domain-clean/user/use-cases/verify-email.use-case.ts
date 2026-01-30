import { getUserByEmailUseCase } from 'auth'
import { UserRepository } from 'database/repositories'

export const verifyEmailUseCase = async (email: string) => {
  const userRepository = new UserRepository()
  
  const user = await userRepository.getByEmail(email)
  
  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  const { user: firebaseUser, error } = await getUserByEmailUseCase(email)
  
  if (error || !firebaseUser) {
    throw new Error('Usuario no encontrado')
  }

  return {
    userId: user.id,
    email: user.email,
    fullName: user.fullName,
    exists: true
  }
}
