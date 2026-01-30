import { cookies } from 'next/headers'

import { FirebaseAdmin } from '../firebase-admin'

export const getCurrentUserUseCase = async () => {
  let firebaseAdmin: FirebaseAdmin | null = null
  try {
    firebaseAdmin = new FirebaseAdmin()
  } catch (e) {
    return {
      error: `Error inicializando Firebase Admin: ${e instanceof Error ? e.message : String(e)}`,
    }
  }

  const sessionCookie = cookies().get('session')?.value

  if (!sessionCookie) {
    return { error: 'No se encontró la cookie de sesión' }
  }

  const auth = firebaseAdmin.getAuth()

  try {
    const decoded = await auth.verifySessionCookie(sessionCookie, true)

    const currentUser = await auth.getUser(decoded.uid)

    if (currentUser.disabled) {
      return { error: 'Usuario deshabilitado' }
    }

    return { currentUser }
  } catch (e) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const err = e as any

    // Errores comunes útiles para UI
    if (err?.errorInfo?.code === 'auth/id-token-revoked') {
      return { error: 'Token revocado' }
    }
    if (err?.errorInfo?.code === 'auth/argument-error') {
      return { error: 'Formato de token inválido' }
    }

    return { error: 'Error verificando sesión' }
  }
}
