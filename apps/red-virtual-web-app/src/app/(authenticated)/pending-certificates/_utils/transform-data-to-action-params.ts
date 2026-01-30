import { formatDateToDDMMYYYY } from 'dates'
import { toUpperCase } from 'string'
import { distributionChannelTranslation } from 'translations'

import { PendingEntryDispatchGuideColumn } from '../_components/pending-entry-dispatch-guides-list.column'

export const transformDataToActionParams = (data: PendingEntryDispatchGuideColumn[]) => {
  const offerorId = data[0].offerorId ?? ''
  const city = 'SANTIAGO'
  const certificateDate = formatDateToDDMMYYYY(new Date().toISOString())
  const receiverInstitution = {
    name: 'CORPORACIÓN RED DE ALIMENTOS',
    rut: '65020518-9',
    address: 'AVENIDA BICENTENARIO 3883 OF 502, VITACURA',
    legalRepresentativeName: 'MARÍA EUGENIA TORRES',
    legalRepresentativeRut: '08012817-7',
  }
  const deliverInstitution = {
    name: toUpperCase(data[0].offerorName),
    rut: toUpperCase(data[0].offerorRut ?? ''),
    address: toUpperCase(data[0].offerorAddress ?? ''),
    legalRepresentativeName: toUpperCase(data[0].offerorLegalRepresentativeName ?? ''),
    legalRepresentativeRut: toUpperCase(data[0].offerorLegalRepresentativeRut ?? ''),
  }
  const intermediaryInstitution = {
    name: '',
    rut: '',
    address: '',
    legalRepresentativeName: '',
    legalRepresentativeRut: '',
  }
  const dispatchGuides = data.map((item) => ({
    id: item.id,
    guideType: toUpperCase(distributionChannelTranslation[item.distributionChannel]),
    guideNumber: toUpperCase(String(item.guideNumber)),
    guideDate: formatDateToDDMMYYYY(item.guideDate),
    receptionDate: formatDateToDDMMYYYY(item.receptionDate),
  }))
  const certifierName = 'ROSA FERNÁNDEZ GONZÁLEZ'
  const certifierRut = '12262321-1'

  return {
    offerorId,
    city,
    certificateDate,
    receiverInstitution,
    deliverInstitution,
    intermediaryInstitution,
    dispatchGuides,
    certifierName,
    certifierRut,
  }
}
