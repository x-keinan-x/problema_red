import {
  createUserUseCase as createFirebaseUser,
  deleteUserUseCase as deleteFirebaseUser,
} from 'auth/firebase/use-cases'
import { UserRepository, UserSocialOrganizationRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'
import { sendCredentialsEmail } from 'mailer'
import { onlyHyphenRut } from 'string'

import { generatePassword } from '../../utils/password-generator'

export interface CreateSocialOrganizationUserUseCaseParams {
  email: string
  firstName: string
  fatherLastName: string
  motherLastName: string
  rut: string
  phone?: string
  roles: number[]
  socialOrganizationId: string
}

export const createSocialOrganizationUserUseCase = async (params: CreateSocialOrganizationUserUseCaseParams) => {
  const { email, firstName, fatherLastName, motherLastName, rut, phone, roles, socialOrganizationId } = params

  const cleanRut = onlyHyphenRut(rut)
  if (!cleanRut) throw new Error('RUT inválido')

  const password = generatePassword()

  const { createdUser } = await createFirebaseUser(email, password)

  try {
    const result = await unitOfWork.startTransaction(async (tx) => {
      const userRepository = new UserRepository()
      const userSocialOrganizationRepository = new UserSocialOrganizationRepository()

      userRepository.setContext(tx)
      userSocialOrganizationRepository.setContext(tx)

      const user = await userRepository.create({
        firebaseUID: createdUser.uid,
        firstName,
        fatherLastName,
        motherLastName,
        rut: cleanRut,
        email,
        phone,
        roles,
      })

      const userSocialOrganization = await userSocialOrganizationRepository.create({
        userId: user.id,
        socialOrganizationId,
      })

      await sendCredentialsEmail({
        userEmail: email,
        userFullName: user.fullName,
        password,
      })

      return { user, userSocialOrganization }
    })

    return result.user
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    await deleteFirebaseUser(createdUser.uid)
    
    const pgCode = err?.code || err?.cause?.code
    if (pgCode === '23505') {
      throw new Error('El RUT ya existe en la base de datos')
    }

    throw err
  }
}
