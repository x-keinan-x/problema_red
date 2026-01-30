import { z } from 'zod'

import { parseZodError } from './parse-zod-error'

export const errorMessageFormatter = (error: unknown) => {
  let errorMessage

  if (error instanceof z.ZodError) {
    errorMessage = parseZodError(error)
  } else {
    errorMessage = `${error}`
  }

  return {
    errorMessage,
    statusCode: error instanceof z.ZodError ? 400 : 500,
  }
}
