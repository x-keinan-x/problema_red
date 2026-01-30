'use server'

import { verifyEmailUseCase } from 'domain-clean/user/use-cases'

export async function verifyEmailAction(email: string) {
  try {
    const verifyEmailResult = await verifyEmailUseCase(email)

    return {
      success: true,
      message: 'Credenciales verificadas correctamente',
      userId: verifyEmailResult.userId,
    }
    
  } catch (e) {
    if (e instanceof Error && (
      e.message.includes('Usuario no encontrado')
    )) {
      return {
        success: false,
        message: 'Email no encontrado en el sistema',
      }
    }

    return {
      success: false,
      message: e instanceof Error ? e.message : 'Error interno del servidor durante el login',
    }
  }
}
