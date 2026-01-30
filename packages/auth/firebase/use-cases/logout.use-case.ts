import { FirebaseClient } from '../firebase-client'

export const logoutUseCase = async () => {
  const firebaseClient = new FirebaseClient()

  const auth = firebaseClient.getAuth()
  await auth.signOut()

  return { success: true }
}
