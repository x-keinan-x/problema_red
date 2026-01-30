import { FirebaseAdmin } from '../firebase-admin'

export const changeUserPasswordUseCase = async (email: string, newPassword: string) => {
  const firebaseAdmin = new FirebaseAdmin()

  const auth = firebaseAdmin.getAuth()
  const user = await auth.getUserByEmail(email)
  
  if (!user) {
    return { error: 'Usuario no encontrado' }
  }

  const updatedUser = await auth.updateUser(user.uid, {
    password: newPassword,
  })
  
  return { updatedUser } 
}
