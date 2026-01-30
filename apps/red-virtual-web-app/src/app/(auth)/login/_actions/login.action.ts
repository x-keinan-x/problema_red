'use server'

import { loginUseCase } from 'domain-clean/user/use-cases'
import { cookies } from 'next/headers'

export interface LoginFormData {
  email: string
  password: string
}

export async function loginAction(formData: LoginFormData) {
  try {
    const { email, password } = formData

    const loginResult = await loginUseCase(email, password)

    const { sessionCookie } = loginResult

    if (!sessionCookie) {
      return {
        success: false,
        message: 'No se pudo crear la cookie de sesión',
      }
    }

    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7) // 7 días

    cookies().set('session', sessionCookie, {
      expires: expiresAt,
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
    })

    return {
      success: true,
      message: 'Sesión iniciada exitosamente',
    }
  } catch (e) {
    if (e instanceof Error && e.message.includes('auth/invalid-credential')) {
      return {
        success: false,
        message: 'Email o contraseña incorrectos',
      }
    }

    return {
      success: false,
      message: e instanceof Error ? e.message : 'Error interno del servidor durante el login',
    }
  }
}
