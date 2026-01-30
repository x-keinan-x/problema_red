import { SimulationOfferRepository } from 'database/repositories'

export const listSimulationOffersBySimulationIdUseCase = async (simulationId: string) => {
  const simulationOfferRepository = new SimulationOfferRepository()

  const simulationOffers = await simulationOfferRepository.listBySimulationId(simulationId)

  return simulationOffers
}
