import { simulationStatusTranslation, simulationTypeTranslation } from 'translations'

import { KeyValuePair } from 'ui'

import { SimulationsColumns } from '../_components/simulations.columns'

export function simulationToKeyValuePair(simulation: SimulationsColumns): KeyValuePair[] {
  return [
    { label: 'Estado', value: simulationStatusTranslation[simulation.status] },
    { label: 'Autor', value: simulation.createdByUserName },
    { label: 'Tipo', value: simulationTypeTranslation[simulation.type] },
    { label: 'Fecha de creación', value: simulation.createdAt },
    { label: 'Desde', value: simulation.fromDate },
    { label: 'Hasta', value: simulation.toDate },
  ]
}
