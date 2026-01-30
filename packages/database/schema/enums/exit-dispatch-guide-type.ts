import { pgEnum } from 'drizzle-orm/pg-core'

export const exitDispatchGuideTypeEnum = pgEnum('exit_dispatch_guide_type', [
  'WAREHOUSE',
  'RDT',
])
