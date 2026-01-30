import { SimulationType } from 'domain-clean/enums'

export const simulationTypeTranslation: Record<SimulationType, string> = {
  [SimulationType.FOOD]: 'Alimento',
  [SimulationType.NON_FOOD]: 'No alimento',
  [SimulationType.MIX]: 'Mixto',
}
