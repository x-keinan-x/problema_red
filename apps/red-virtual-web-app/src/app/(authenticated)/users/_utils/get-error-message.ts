import { ERROR_MESSAGES } from './error-messages'

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    for (const [key, message] of Object.entries(ERROR_MESSAGES)) {
      if (error.message.includes(key)) {
        return message
      }
    }

    return error.message
  }

  return 'Error interno del servidor'
}
