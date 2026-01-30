import {
  createUserUseCase as createFirebaseUser,
  deleteUserUseCase as deleteFirebaseUser,
} from 'auth/firebase/use-cases'
import { UserRepository } from 'database/repositories'
import { sendCredentialsEmail } from 'mailer'
import { onlyHyphenRut } from 'string'

import { generatePassword } from '../../utils/password-generator'

export interface CreateUserUseCaseParams {
  email: string
  firstName: string
  fatherLastName: string
  motherLastName: string
  rut: string
  phone?: string
  roles: number[]
}

export const createUserUseCase = async (params: CreateUserUseCaseParams) => {
  const { email, firstName, fatherLastName, motherLastName, rut, phone, roles } = params

  const cleanRut = onlyHyphenRut(rut)
  if (!cleanRut) throw new Error('RUT inválido')

  const password = generatePassword()

  const { createdUser } = await createFirebaseUser(email, password)

  const userRepository = new UserRepository()

  try {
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

    await sendCredentialsEmail({
      userEmail: email,
      userFullName: user.fullName,
      password,
    })

    return user
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    // revertir en Firebase en caso de error
    await deleteFirebaseUser(createdUser.uid)
    const pgCode = err?.code || err?.cause?.code
    if (pgCode === '23505') {
      // unique_violation en Postgres
      throw new Error('El RUT ya existe en la base de datos')
    }

    throw err
  }
}
