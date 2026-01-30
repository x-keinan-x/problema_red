import { FirebaseAdmin } from '../firebase-admin'

export const createUserUseCase = async (email: string, password: string) => {
  const firebaseAdmin = new FirebaseAdmin()

  const auth = firebaseAdmin.getAuth()

  const createdUser = await auth.createUser({ email, password })

  return { createdUser }
}
