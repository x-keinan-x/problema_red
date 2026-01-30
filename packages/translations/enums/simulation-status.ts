import { SimulationStatus } from 'domain-clean/enums'

export const simulationStatusTranslation: Record<SimulationStatus, string> = {
  [SimulationStatus.PENDING]: 'Pendiente',
  [SimulationStatus.EVALUATED]: 'Evaluado',
  [SimulationStatus.FAILED]: 'Fallido',
}
