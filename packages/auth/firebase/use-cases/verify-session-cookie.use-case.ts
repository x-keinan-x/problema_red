import { FirebaseAdmin } from '../firebase-admin'

export const verifySessionCookieUseCase = async (sessionCookie: string | undefined) => {
  if (!sessionCookie) return false

  const firebaseAdmin = new FirebaseAdmin()
  const auth = firebaseAdmin.getAuth()

  try {
    const decodedToken = await auth.verifySessionCookie(sessionCookie, true)
    
    return !!decodedToken
  } catch {
    return false
  }
}
