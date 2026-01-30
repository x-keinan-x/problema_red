import { getExitRecoveryRateExemptionRequestUseCase } from 'domain-clean/exit-recovery-rate-exemption-request/use-cases/get-exit-recovery-rate-exemption-request.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const data = await getExitRecoveryRateExemptionRequestUseCase(id)

    const response = {
      exitRecoveryRateExemptionRequest: convertToPlainObject(data.exitRecoveryRateExemptionRequest),
      ...(data.offerItems && { offerItems: convertToPlainObject(data.offerItems) }),
      ...(data.donationBoxItems && { donationBoxItems: convertToPlainObject(data.donationBoxItems) }),
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
