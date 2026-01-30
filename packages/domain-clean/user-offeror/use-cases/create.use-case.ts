import {
  createUserUseCase as createFirebaseUser,
  deleteUserUseCase as deleteFirebaseUser,
} from 'auth/firebase/use-cases'
import { UserRepository, UserOfferorRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'
import { sendCredentialsEmail } from 'mailer'
import { onlyHyphenRut } from 'string'
import { getPostgresErrorMessage } from 'utils'

import { generatePassword } from '../../utils/password-generator'

export interface CreateOfferorUserUseCaseParams {
  email: string
  firstName: string
  fatherLastName: string
  motherLastName: string
  rut: string
  phone?: string
  roles: number[]
  offerorId: string
}

export const createOfferorUserUseCase = async (params: CreateOfferorUserUseCaseParams) => {
  const { email, firstName, fatherLastName, motherLastName, rut, phone, roles, offerorId } = params

  const cleanRut = onlyHyphenRut(rut)
  if (!cleanRut) throw new Error('RUT inválido')

  const password = generatePassword()

  const { createdUser } = await createFirebaseUser(email, password)

  try {
    const result = await unitOfWork.startTransaction(async (tx) => {
      const userRepository = new UserRepository()
      const userOfferorRepository = new UserOfferorRepository()

      userRepository.setContext(tx)
      userOfferorRepository.setContext(tx)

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

      const userOfferor = await userOfferorRepository.create({
        userId: user.id,
        offerorId,
      })

      await sendCredentialsEmail({
        userEmail: email,
        userFullName: user.fullName,
        password,
      })

      return { user, userOfferor }
    })

    return result.user
  } catch (error) {
    await deleteFirebaseUser(createdUser.uid)

    const { message } = getPostgresErrorMessage(error, {
      uniqueViolationMessage: 'El RUT o email ya existe en la base de datos',
    })

    throw new Error(message)
  }
}
