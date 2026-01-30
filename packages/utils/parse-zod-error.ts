import { z } from 'zod'

export const parseZodError = (errorMessage: z.ZodError) => {
  const formattedErrors = errorMessage.errors.map((err) => ({
    path: err.path.join('.'),
    message: err.message,
  }))

  return formattedErrors
}
