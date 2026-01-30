import {
  createUserUseCase as createFirebaseUser,
  deleteUserUseCase as deleteFirebaseUser,
} from 'auth/firebase/use-cases'
import { UserRepository, UserOfferorStoreRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'
import { sendCredentialsEmail } from 'mailer'
import { onlyHyphenRut } from 'string'
import { getPostgresErrorMessage } from 'utils'

import { generatePassword } from '../../utils/password-generator'

export interface CreateOfferorStoreUserUseCaseParams {
  email: string
  firstName: string
  fatherLastName: string
  motherLastName: string
  rut: string
  phone?: string
  roles: number[]
  offerorStoreId: string
}

export const createOfferorStoreUserUseCase = async (
  params: CreateOfferorStoreUserUseCaseParams,
) => {
  const { email, firstName, fatherLastName, motherLastName, rut, phone, roles, offerorStoreId } =
    params
  const cleanRut = onlyHyphenRut(rut)
  if (!cleanRut) throw new Error('RUT inválido')

  const password = generatePassword()

  const { createdUser } = await createFirebaseUser(email, password)

  try {
    const result = await unitOfWork.startTransaction(async (tx) => {
      const userRepository = new UserRepository()
      const userOfferorStoreRepository = new UserOfferorStoreRepository()

      userRepository.setContext(tx)
      userOfferorStoreRepository.setContext(tx)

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

      const userOfferorStore = await userOfferorStoreRepository.create({
        userId: user.id,
        offerorStoreId,
      })

      await sendCredentialsEmail({
        userEmail: email,
        userFullName: user.fullName,
        password,
      })

      return { user, userOfferorStore }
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
