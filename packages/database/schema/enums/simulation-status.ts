import { pgEnum } from 'drizzle-orm/pg-core'

export const simulationStatusEnum = pgEnum('simulation_status', [
  'PENDING',
  'EVALUATED',
  'FAILED',
])
