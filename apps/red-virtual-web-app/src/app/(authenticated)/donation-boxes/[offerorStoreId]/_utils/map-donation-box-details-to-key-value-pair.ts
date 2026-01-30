import { DonationBoxWithRelations } from 'domain-clean/donation-box/donation-box.entity'
import { donationBoxStatusTranslation } from 'translations/enums/donation-box-status'

import { KeyValuePair } from 'ui'

export const mapDonationBoxDetailsToKeyValuePairs = (donationBox?: DonationBoxWithRelations): KeyValuePair[] | undefined => {
  if (!donationBox) return undefined

  return [
    {
      label: 'Número interno de caja:',
      value: `${donationBox.internalBoxNumber ?? '-'}`,
    },
    {
      label: 'Peso:',
      value: `${donationBox.weight ?? '-'}`,
    },
    {
      label: 'Estado:',
      value: `${donationBoxStatusTranslation[donationBox.status] ?? '-'}`,
    },
    {
      label: 'Horario de retiro:',
      value: `${donationBox.offerorStore?.retirementSchedule ?? '-'}`,
    },
    {
      label: 'Notas de retiro:',
      value: `${donationBox.offerorStore?.retirementNotes ?? '-'}`,
    },
  ]
}