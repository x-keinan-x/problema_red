export enum PostgresErrorCode {
  UNIQUE_VIOLATION = '23505',
  FOREIGN_KEY_VIOLATION = '23503',
  NOT_NULL_VIOLATION = '23502',
  CHECK_VIOLATION = '23514',
  INVALID_TEXT_REPRESENTATION = '22P02',
  NUMERIC_VALUE_OUT_OF_RANGE = '22003',
  STRING_DATA_RIGHT_TRUNCATION = '22001',
  DEADLOCK_DETECTED = '40P01',
}

export type PostgresErrorLike = Error & {
  code?: string
  detail?: string
  schema?: string
  table?: string
  constraint?: string
  column?: string
}

function findPostgresError(error: unknown): PostgresErrorLike | null {
  if (!error || typeof error !== 'object') return null

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const err = error as any

  if (typeof err.code === 'string') {
    return err as PostgresErrorLike
  }

  if (err.cause) {
    const fromCause = findPostgresError(err.cause)
    if (fromCause) return fromCause
  }

  if (err.originalError) {
    const fromOriginal = findPostgresError(err.originalError)
    if (fromOriginal) return fromOriginal
  }

  return null
}

export interface PostgresHandledError {
  pgCode?: PostgresErrorCode
  message: string
  raw?: PostgresErrorLike | null
}

export function getPostgresErrorMessage(
  error: unknown,
  options?: {
    defaultMessage?: string
    uniqueViolationMessage?: string
    foreignKeyViolationMessage?: string
    notNullViolationMessage?: string
    checkViolationMessage?: string
    invalidTextRepresentationMessage?: string
  },
): PostgresHandledError {
  const defaultMessage = options?.defaultMessage ?? 'Error interno en la base de datos'
  const pgError = findPostgresError(error)

  if (!pgError?.code) {
    if (error instanceof Error && error.message) {
      return { message: error.message, raw: null }
    }

    return { message: defaultMessage, raw: null }
  }

  switch (pgError.code) {
    case PostgresErrorCode.UNIQUE_VIOLATION:
      return {
        pgCode: PostgresErrorCode.UNIQUE_VIOLATION,
        message: options?.uniqueViolationMessage ?? 'Ya existe un registro con estos datos',
        raw: pgError,
      }

    case PostgresErrorCode.FOREIGN_KEY_VIOLATION:
      return {
        pgCode: PostgresErrorCode.FOREIGN_KEY_VIOLATION,
        message:
          options?.foreignKeyViolationMessage ??
          'No se puede modificar o eliminar este registro porque está siendo utilizado',
        raw: pgError,
      }

    case PostgresErrorCode.NOT_NULL_VIOLATION:
      return {
        pgCode: PostgresErrorCode.NOT_NULL_VIOLATION,
        message:
          options?.notNullViolationMessage ?? 'Falta información obligatoria en uno de los campos',
        raw: pgError,
      }

    case PostgresErrorCode.CHECK_VIOLATION:
      return {
        pgCode: PostgresErrorCode.CHECK_VIOLATION,
        message:
          options?.checkViolationMessage ??
          'Los datos no cumplen con una restricción interna de la base de datos',
        raw: pgError,
      }

    case PostgresErrorCode.INVALID_TEXT_REPRESENTATION:
      return {
        pgCode: PostgresErrorCode.INVALID_TEXT_REPRESENTATION,
        message:
          options?.invalidTextRepresentationMessage ??
          'Uno de los campos tiene un formato inválido',
        raw: pgError,
      }

    default:
      return {
        pgCode: pgError.code as PostgresErrorCode,
        message: defaultMessage,
        raw: pgError,
      }
  }
}
