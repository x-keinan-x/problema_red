import { OfferorStoreSchema } from 'domain-clean/offeror-store/offeror-store.entity'
import { z } from 'zod'

import { CreateOfferorStoreSchema } from '../_components/forms/create-offeror-store-schema'

export function mapOfferorStoreDetailsToForm(
  details?: z.infer<typeof OfferorStoreSchema>,
): Partial<CreateOfferorStoreSchema> | undefined {
  if (!details) return undefined

  return {
    name: details.name,
    offerorId: details.offerorId,
    status: details.status,
    addressStreet: details.addressStreet ?? undefined,
    addressNumber: details.addressNumber ?? undefined,
    commune: details.commune ?? undefined,
    region: details.region ?? undefined,
    internalCode: details.internalCode ?? undefined,
    addressNotes: details.addressNotes ?? undefined,
    coordLat: details.coordLat ?? undefined,
    coordLng: details.coordLng ?? undefined,
    retirementSchedule: details.retirementSchedule ?? undefined,
    retirementNotes: details.retirementNotes ?? undefined,
  }
}
