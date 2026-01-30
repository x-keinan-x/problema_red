import { UserRepository } from 'database/repositories'

import { UserStatus } from '../../enums/user-status';

export const updateUserUseCase = async (
  id: string,
  data: { status?: UserStatus; name?: string }
) => {
  const userRepository = new UserRepository()
  const updatedUser = await userRepository.update(id, data)

  if (!updatedUser) {
    throw new Error('Usuario no encontrado')
  }

  return updatedUser
}
