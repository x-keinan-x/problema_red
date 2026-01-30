import { FirebaseAdmin } from '../firebase-admin'

export const generatePasswordResetLinkUseCase = async (email: string) => {
  const firebaseAdmin = new FirebaseAdmin()

  const auth = firebaseAdmin.getAuth()

  const firebaseResetLink = await auth.generatePasswordResetLink(email, { url: `${process.env.WEB_APP_URL}/reset-password` })
  const url = new URL(firebaseResetLink)
  const oobCode = url.searchParams.get('oobCode')

  const resetLink = `${process.env.WEB_APP_URL}/reset-password?token=${oobCode}`

  return { resetLink }
}
