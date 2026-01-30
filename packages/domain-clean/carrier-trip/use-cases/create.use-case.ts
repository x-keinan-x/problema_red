import { unitOfWork } from 'database'
import { CarrierRepository, CarrierTripRepository, ScheduledStoreEntryRepository } from 'database/repositories'
import { CarrierTripCharge , CarrierTripType } from 'domain-clean/enums'

export interface CreateCarrierTripUseCaseParams {
  offerorId: string
  offerorStoreId: string
  carrierName: string
  quantity: number
  charge: CarrierTripCharge
  detail: string
  type: CarrierTripType
  dueDate: string
  scheduledTime: string
  scheduledDate: string
}

export const createCarrierTripUseCase = async (params: CreateCarrierTripUseCaseParams) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const carrierRepository = new CarrierRepository()
    const carrierTripRepository = new CarrierTripRepository()
    const scheduledStoreEntryRepository = new ScheduledStoreEntryRepository()

    carrierRepository.setContext(tx)
    carrierTripRepository.setContext(tx)
    scheduledStoreEntryRepository.setContext(tx)

    let carrierId: string

    const existingCarrier = await carrierRepository.findByOfferorIdAndName(params.offerorId, params.carrierName)
    
    if (existingCarrier) {
      carrierId = existingCarrier.id
    } else {
      const newCarrier = await carrierRepository.create({
        name: params.carrierName,
        offerorId: params.offerorId,
      })
      carrierId = newCarrier.id
    }

    const scheduledStoreEntry = await scheduledStoreEntryRepository.create({
      offerorStoreId: params.offerorStoreId,
      scheduledDate: params.scheduledDate,
      scheduledTime: params.scheduledTime,
    })

    const carrierTrip = await carrierTripRepository.create({
      ...params,
      carrierId,
      scheduledStoreEntryId: scheduledStoreEntry.id,
    })

    return carrierTrip
  })
}
