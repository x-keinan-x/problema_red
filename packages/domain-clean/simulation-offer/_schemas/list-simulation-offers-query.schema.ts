import { z } from 'zod'

export const ListSimulationOffersQuerySchema = z
  .object({
    simulationId: z.string().min(1, 'simulationId is required'),
  })
  .strict()

export type ListSimulationOffersQueryInput = z.infer<typeof ListSimulationOffersQuerySchema>
