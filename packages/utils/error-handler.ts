/* eslint-disable no-console */
import { NextResponse } from 'next/server'

import { errorMessageFormatter } from './error-message-formatter'

export const errorHandler = (e: unknown) => {
  const { errorMessage, statusCode } = errorMessageFormatter(e)

  // eslint-disable-next-line no-console
  console.log(errorMessage)

  return NextResponse.json({ message: errorMessage }, { status: statusCode })
}
