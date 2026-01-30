import { getEntryRecoveryRateExemptionRequestUseCase } from 'domain-clean/entry-recovery-rate-exemption-request/use-cases/get-entry-recovery-rate-exemption-request.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const data = await getEntryRecoveryRateExemptionRequestUseCase(id)
    
    if (!data || data === null) {
      return NextResponse.json({ message: 'Solicitud de excepción de tasa de recuperación no encontrada' }, { status: 404 })
    }

    const response = 'entryRecoveryRateExemptionRequest' in data
      ? {
          entryRecoveryRateExemptionRequest: convertToPlainObject(data.entryRecoveryRateExemptionRequest),
          entryDispatchGuideItems: convertToPlainObject(data.entryDispatchGuideItems),
        }
      : {
          entryRecoveryRateExemptionRequest: convertToPlainObject(data),
          entryDispatchGuideItems: [],
        }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
