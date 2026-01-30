import { formatRut } from '@abstract-cl/rut-ts'
import { Offeror } from 'domain-clean/offeror/offeror.entity'

import { OfferorColumns } from '../_components/offeror-list.columns'

export const offerorDataToColumns = (data: Offeror): OfferorColumns => {
  return {
    id: data.id,
    rut: formatRut(data.rut) ?? '',
    name: data.name ?? '-',
    address: data.fullAddress ?? '-',
    legalRepresentativeName: data.legalRepresentativeName ?? '-',
    legalRepresentativeRut: formatRut(data.legalRepresentativeRut) ?? '-',
    status: data.status ?? '-',
    numberOfStores: data.stores?.length ?? 0,
    displayId: data.displayId,
  }
}
