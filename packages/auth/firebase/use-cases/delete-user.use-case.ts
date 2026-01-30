import { FirebaseAdmin } from '../firebase-admin'

export const deleteUserUseCase = async (firebaseUID: string) => {
  const firebaseAdmin = new FirebaseAdmin()

  const auth = firebaseAdmin.getAuth()

  await auth.deleteUser(firebaseUID)

  return { success: true }
}
