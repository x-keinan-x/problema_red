'use server'

import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'
import { validateExitRecoveryRateExemptionRequestUseCase } from 'domain-clean/exit-recovery-rate-exemption-request/use-cases/validate-exit-recovery-rate-exemption-request.use-case'
import { revalidatePath } from 'next/cache'

export const validateExitRecoveryRateExemptionRequestAction = async (id: string, status: RecoveryRateExemptionRequestStatus) => {
  try {
    const result = await validateExitRecoveryRateExemptionRequestUseCase(id, status)

    if (!result) {
      return {
        success: false,
        message: 'Error al validar la solicitud de excepción de tasa de recuperación',
      }
    }

    revalidatePath('/recovery-rates/exemption')

    return {
      success: true,
      message: 'Solicitud de excepción de tasa de recuperación validada exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al validar la solicitud de excepción de tasa de recuperación'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
