import { UserRepository } from 'database/repositories'
import { UserStatus } from 'domain-clean/enums'

export interface EditUserUseCaseParams {
  id: string
  firstName?: string
  fatherLastName?: string
  motherLastName?: string
  roles?: number[]
  phone?: string
  status?: UserStatus
}

export const editUserUseCase = async (params: EditUserUseCaseParams) => {
  const { id, firstName, fatherLastName, motherLastName, roles, phone, status } = params

  const userRepository = new UserRepository()

  const updatedUser = await userRepository.update(id, {
    firstName,
    fatherLastName,
    motherLastName,
    roles,
    phone,
    status,
  })

  if (!updatedUser) {
    throw new Error('Error actualizando usuario')
  }

  return updatedUser
}
