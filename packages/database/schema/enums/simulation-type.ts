import { pgEnum } from 'drizzle-orm/pg-core'

export const simulationTypeEnum = pgEnum('simulation_type', [
  'FOOD',
  'NON_FOOD',
  'MIX',
])
