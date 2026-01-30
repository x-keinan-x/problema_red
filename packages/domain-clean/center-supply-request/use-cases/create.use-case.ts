import { CenterSupplyRequestRepository } from 'database'
import { CenterOfferRepository } from 'database/repositories/center-offer.repository'
import { CenterSupplyRequestInput } from 'database/schema'
import { formatDateToDDMMYYYY } from 'dates'
import { HttpClient } from 'http-client'

import { CenterSupplyRequestStatus } from '../../enums'
import { getCurrentUserUseCase } from '../../user/use-cases'
import { ApplicationError } from '../../utils'

export type CreateCenterSupplyRequestParams = Omit<CenterSupplyRequestInput, 'id' | 'createdAt' | 'updatedAt' | 'requestedBy'>

export const createCenterSupplyRequestUseCase = async (params: CreateCenterSupplyRequestParams) => {
  const user = await getCurrentUserUseCase()

  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  const centerSupplyRequestRepository = new CenterSupplyRequestRepository()
  const centerOfferRepository = new CenterOfferRepository()

  const supplyRequestData = {
    ...params,
    requestedBy: user.id,
    status: CenterSupplyRequestStatus.PENDING,
  }

  const supplyRequest = await centerSupplyRequestRepository.create(supplyRequestData)

  if (!process.env.SQS_CONSUMER_URL) {
    throw new Error('SQS_CONSUMER_URL environment variable is not set')
  }

  const httpClient = new HttpClient(process.env.SQS_CONSUMER_URL)

  try {
    await httpClient.sendRequest({
      path: 'run',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': process.env.API_SECURITY_KEY as string,
      },
      body: {
        request_id: supplyRequest.id,
        center_id: supplyRequestData.centerId,
        flow: supplyRequestData.channel,
        type: supplyRequestData.type,
        withdrawal_date: formatDateToDDMMYYYY(supplyRequestData.withdrawalDate),
        days_covered: supplyRequestData.daysCovered,
      },
    })

    const centerOffer = await centerOfferRepository.findBySupplyRequestId(supplyRequest.id)

    if (!centerOffer) {
      throw new Error('Error al obtener la propuesta')
    }

    return {
      offer: centerOffer.offer,
      centerSupplyRequestId: supplyRequest.id,
    }
  } catch (error) {
    await centerSupplyRequestRepository.update(supplyRequest.id, {
      status: CenterSupplyRequestStatus.FAILED,
    })

    const applicationError = ApplicationError.fromMessage(
      error instanceof Error ? error.message : 'Error desconocido',
    )

    throw applicationError
  }
}
