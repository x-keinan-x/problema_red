import { CarrierTrip } from 'database/schema'
import { carrierTripChargeTranslation } from 'translations/enums/carrier-trip-charge'
import { carrierTripTypeTranslation } from 'translations/enums/carrier-trip-type'

export const carrierTripDataMapper = (carrierTrip: CarrierTrip) => {
  return {
    ...carrierTrip,
    charge: carrierTrip.charge ? carrierTripChargeTranslation[carrierTrip.charge] : null,
    type: carrierTrip.type ? carrierTripTypeTranslation[carrierTrip.type] : null,
  }
}
