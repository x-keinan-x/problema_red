export enum ApplicationErrorCode {
  NO_PROPOSAL_GENERATED = 'NO_PROPOSAL_GENERATED',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

export class ApplicationError extends Error {
  constructor(
    public readonly code: ApplicationErrorCode,
    message: string,
  ) {
    super(message)
    this.name = 'ApplicationError'
  }

  static fromMessage(message: string): ApplicationError {
    if (message.includes('No se generó una propuesta')) {
      return new ApplicationError(
        ApplicationErrorCode.NO_PROPOSAL_GENERATED,
        'No se generó una propuesta',
      )
    }

    return new ApplicationError(ApplicationErrorCode.UNKNOWN_ERROR, message)
  }
}
