'use server'

import { logoutUseCase } from 'auth'
import { cookies } from 'next/headers'

export async function logoutAction() {
  try {
    const sessionCookie = cookies().get('session')?.value

    if (!sessionCookie) {
      return {
        success: false,
        message: 'Session cookie no encontrada',
      }
    }

    cookies().delete('session')

    const logoutResult = await logoutUseCase()

    return {
      success: logoutResult.success,
      message: 'Sesión cerrada exitosamente',
    }
  } catch (e) {
    return {
      success: false,
      message: `Error interno del servidor durante el logout: ${e}`,
    }
  }
}
