export const ERROR_MESSAGES: Record<string, string> = {
  'email address is already in use': 'El email ya está en uso',
  'Failed query': 'El RUT ya está en uso',
  'password requirements': 'La contraseña debe tener al menos 8 caracteres',
}

export type ErrorMessageKey = keyof typeof ERROR_MESSAGES

export type ErrorMessageValue = typeof ERROR_MESSAGES[ErrorMessageKey]
