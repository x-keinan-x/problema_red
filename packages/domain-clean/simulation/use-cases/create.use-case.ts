import { SimulationRepository } from 'database/repositories'
import { SimulationInput } from 'database/schema'
import { formatDateToDDMMYYYY, getDaysBetweenDates } from 'dates'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { HttpClient } from 'http-client'

import { ApplicationError } from '../../utils'

export type CreateSimulationUseCaseParams = Omit<SimulationInput, 'createdById'> & {
  centerGroupIds: string[]
  warehouseInventoryItemIds: string[]
}

export const createSimulationUseCase = async (params: CreateSimulationUseCaseParams) => {
  const { centerGroupIds, warehouseInventoryItemIds, ...simulationData } = params

  const simulationRepository = new SimulationRepository()
  const currentUser = await getCurrentUserUseCase()

  const simulation = await simulationRepository.create({
    ...simulationData,
    createdById: currentUser.id,
  })

  const daysCovered = getDaysBetweenDates(simulationData.fromDate, simulationData.toDate)

  if (!process.env.SQS_CONSUMER_URL) {
    throw new Error('SQS_CONSUMER_URL environment variable is not set')
  }

  const httpClient = new HttpClient(process.env.SQS_CONSUMER_URL)

  try {
    await httpClient.sendRequest({
      path: 'run-simulation',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': process.env.API_SECURITY_KEY as string,
      },
      body: {
        simulation_id: simulation.id,
        center_group_ids: centerGroupIds,
        warehouse_inventory_item_ids: warehouseInventoryItemIds,
        flow: 'bodega',
        type: simulationData.type || undefined,
        withdrawal_date: formatDateToDDMMYYYY(simulationData.fromDate),
        days_covered: daysCovered,
      },
    })

    return simulation
  } catch (error) {
    const applicationError = ApplicationError.fromMessage(
      error instanceof Error ? error.message : 'Error desconocido',
    )

    throw applicationError
  }
}
