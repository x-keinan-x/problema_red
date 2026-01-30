import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { CenterStatus } from 'domain-clean/enums'
import { distributionChannelTranslation } from 'translations'

import { KeyValuePair } from 'ui'

export const centerDataToRowInformation = (center: CenterWithRelations): KeyValuePair[] => {
  const centerConfiguration = center.centerConfiguration
  const beneficiaries = centerConfiguration?.beneficiaries

  const rowsInfo: KeyValuePair[] = [
    { label: 'Nombre', value: center.name },
    { label: 'Fecha Incorporación', value: center.incorporationDate ?? '-'},
    { label: 'Descripción', value: 'Residencia o guardería de NNAJ' },
    { label: 'Tipo de Entrega', value: centerConfiguration?.appliesBasket
      ? 'Entrega canasta'
      : 'No entrega canasta'
    },
    { label: 'Dirección', value: center.addressStreet + ' ' + center.addressNumber},
    { label: '', value: '' },
    { label: 'Coordenada X', value: center.coordLat ?? '-'},
    { label: 'Coordenada Y', value: center.coordLng ?? '-'},
    { label: 'Acepta Sellos', value: centerConfiguration?.acceptsSeals
      ? 'Sí'
      : 'No'
    },
    { label: 'Recibe Avisos', value: centerConfiguration?.receivesAlert
      ? 'Sí'
      : 'No'
    },
    { label: 'Solicita para otros', value: centerConfiguration?.requestsForOthers
      ? 'Sí'
      : 'No'
    },
    { label: 'Solicita para sí mismo', value: centerConfiguration?.requestsForSelf
      ? 'Sí'
      : 'No'
    },
    { label: 'Puede Operar', value: center.status === CenterStatus.ACTIVE
      ? 'Sí'
      : 'No'
    },
    { label: 'N° Beneficiarios', value: centerConfiguration?.amountOfBeneficiary.toString() ?? '-'},
    { label: 'N° Mujeres', value: beneficiaries?.women.toString() ?? '-'},
    { label: 'N° Hombres', value: beneficiaries?.men.toString() ?? '-'},
    { label: '0 - 2 años', value: beneficiaries?.age0to2.toString() ?? '-'},
    { label: '3 - 5 años', value: beneficiaries?.age3to5.toString() ?? '-'},
    { label: '6 - 13 años', value: beneficiaries?.age6to13.toString() ?? '-'},
    { label: '14 - 17 años', value: beneficiaries?.age14to17.toString() ?? '-'},
    { label: '18 - 29 años', value: beneficiaries?.age18to29.toString() ?? '-'},
    { label: '30 - 59 años', value: beneficiaries?.age30to59.toString() ?? '-'},
    { label: '+60 años', value: beneficiaries?.age60Plus.toString() ?? '-'},
    { label: 'Canal', value: centerConfiguration?.distributionChannels.map(
      channel => distributionChannelTranslation[channel]
    ).join(', ') ?? '-'},
  ]

  return rowsInfo
}
