export const ERROR_MESSAGES: Record<string, string> = {
  'Failed query': 'Este RUT ya está registrado',
  'duplicate key': 'Este RUT ya está registrado',
  'unique constraint': 'Este RUT ya está registrado',
  'Invalid RUT': 'El RUT ingresado no es válido',
  'Invalid Legal Representative RUT': 'El RUT del representante legal no es válido',
}

export type ErrorMessageKey = keyof typeof ERROR_MESSAGES

export type ErrorMessageValue = typeof ERROR_MESSAGES[ErrorMessageKey]
