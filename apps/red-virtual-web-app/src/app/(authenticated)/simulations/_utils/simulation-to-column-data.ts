import { formatDateToDDMMYYYY } from 'dates'
import { Simulation } from 'domain-clean/simulation/simulation.entity'

import { SimulationsColumns } from '../_components/simulations.columns'

export function simulationToColumnData(simulations: Simulation[]): SimulationsColumns[] {
  return simulations.map((simulation) => ({
    id: simulation.id,
    displayId: simulation.displayId,
    name: simulation.name,
    status: simulation.status,
    createdByUserName: simulation.createdByUser?.fullName ?? '',
    type: simulation.type,
    createdAt: formatDateToDDMMYYYY(simulation.createdAt),
    fromDate: formatDateToDDMMYYYY(simulation.fromDate),
    toDate: formatDateToDDMMYYYY(simulation.toDate),
  }))
}
