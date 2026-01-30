import { signInWithEmailAndPassword } from 'firebase/auth'

import { FirebaseAdmin } from '../firebase-admin'
import { FirebaseClient } from '../firebase-client'

export const loginUseCase = async (email: string, password: string) => {
  const firebaseClient = new FirebaseClient()
  const firebaseAdmin = new FirebaseAdmin()

  const auth = firebaseClient.getAuth()
  const userCredential = await signInWithEmailAndPassword(auth, email, password)
  const idToken = await userCredential.user.getIdToken()
  const sessionCookie = await firebaseAdmin
    .getAuth()
    .createSessionCookie(idToken, { expiresIn: 1000 * 60 * 60 * 24 * 7 }) // 7 días

  return { sessionCookie, firebaseUid: userCredential.user }
}
