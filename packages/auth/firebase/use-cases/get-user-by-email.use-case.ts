import { FirebaseAdmin } from '../firebase-admin'

export const getUserByEmailUseCase = async (email: string) => {
  let firebaseAdmin: FirebaseAdmin | null = null
  try {
    firebaseAdmin = new FirebaseAdmin()
  } catch (e) {
    return { error: 'Error inicializando Firebase Admin' }
  }

  const auth = firebaseAdmin.getAuth()

  try {
    const userRecord = await auth.getUserByEmail(email)
    
    if (userRecord.disabled) {
      return { error: 'Usuario deshabilitado' }
    }

    return { user: userRecord }
  } catch (e) {
    const err = e as any

    // Errores comunes útiles para UI
    if (err?.errorInfo?.code === 'auth/user-not-found') {
      return { error: 'Usuario no encontrado' }
    }
    if (err?.errorInfo?.code === 'auth/invalid-email') {
      return { error: 'Email inválido' }
    }

    return { error: 'Error obteniendo usuario' }
  }
}
