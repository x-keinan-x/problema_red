import { CenterWithRelations } from 'domain-clean/center/center.entity'
import {
  centerStatusTranslation,
  priorityTranslation,
  communeTranslation,
  regionTranslation,
} from 'translations'

import { KeyValuePair } from 'ui'

export const centerDataToRowGeneralInformation = (center: CenterWithRelations): KeyValuePair[] => {
  const centerConfiguration = center.centerConfiguration

  const rowsInfo: KeyValuePair[] = [
    { label: 'Nombre Centro', value: center.name },
    { label: 'Fecha Incorporación', value: center.incorporationDate ?? '-' },
    {
      label: 'Tipo de Entrega',
      value: centerConfiguration?.appliesBasket ? 'Entrega canasta' : 'No entrega canasta',
    },
    { label: 'Descripción', value: center.description ?? '-' },
    { label: '', value: '' },
    { label: 'Calle ', value: center.addressStreet ?? '-' },
    { label: 'Nº', value: center.addressNumber ?? '-' },
    { label: 'Comuna', value: communeTranslation[center.commune] },
    { label: 'Región', value: regionTranslation[center.region] },
    { label: 'Notas', value: center.addressNotes ?? '-' },
    { label: 'Acepta Sellos', value: centerConfiguration?.acceptsSeals ? 'Sí' : 'No' },
    { label: 'Recibe Avisos', value: centerConfiguration?.receivesAlert ? 'Sí' : 'No' },
    { label: 'Solicita para otros', value: centerConfiguration?.requestsForOthers ? 'Sí' : 'No' },
    { label: 'Teléfono', value: center.phone ?? '-' },
    { label: 'Estado', value: centerStatusTranslation[center.status] },
    { label: 'Prioridad', value: priorityTranslation[center.priority] },
  ]

  return rowsInfo
}
