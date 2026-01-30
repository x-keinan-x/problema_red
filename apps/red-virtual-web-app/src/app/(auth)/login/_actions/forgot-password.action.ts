'use server'

import { generatePasswordResetLinkUseCase } from 'auth'
import { verifyEmailUseCase } from 'domain-clean/user/use-cases'
import { sendResetPasswordEmail } from 'mailer'

export async function forgotPasswordAction(email: string) {
  try {
    const [resetLinkResult, verifyEmailResult] = await Promise.all([
      generatePasswordResetLinkUseCase(email),
      verifyEmailUseCase(email),
    ])
    const { resetLink } = resetLinkResult
    const { fullName } = verifyEmailResult

    if (!resetLink) {
      throw new Error('Error al generar el link de restablecimiento de contraseña')
    }

    const response = await sendResetPasswordEmail({ 
      userEmail: email,
      userFullName: fullName,
      resetUrl: resetLink,
    })

    if (response !== 202) {
      throw new Error('Error al enviar el email de restablecimiento de contraseña')
    }
    
    return {
      success: true,
      message: 'Se ha enviado un email con las instrucciones para recuperar tu contraseña',
    }
    
  } catch (e) {
    return {
      success: false,
      message: e instanceof Error ? e.message : 'Error interno del servidor',
    }
  }
}
