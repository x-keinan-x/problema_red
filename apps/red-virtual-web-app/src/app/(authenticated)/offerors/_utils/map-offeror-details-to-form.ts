import { CreateOfferorSchema } from '../_components/forms/create-offeror-schema'
import { GetOfferorDetailResponse } from '../_fetchers/use-get-offeror-detail.fetcher'

export function mapOfferorDetailsToForm(
  details?: GetOfferorDetailResponse,
): Partial<CreateOfferorSchema> | undefined {
  if (!details) return undefined

  return {
    name: details.name,
    rut: details.rut ?? undefined,
    legalName: details.legalName ?? undefined,
    streetAddress: details.addressStreet ?? undefined,
    streetNumber: details.addressNumber ?? undefined,
    legalRepresentativeName: details.legalRepresentativeName ?? undefined,
    legalRepresentativeRut: details.legalRepresentativeRut ?? undefined,
    type: details.type,
    status: details.status,
    commune: details.commune ?? undefined,
    region: details.region ?? undefined,
    addressNotes: details.addressNotes ?? undefined,
    distributionChannels: details.distributionChannels,
    coordLat: details.coordLat ?? undefined,
    coordLng: details.coordLng ?? undefined,
  }
}
