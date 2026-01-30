import { pgEnum } from 'drizzle-orm/pg-core'

export const adjustmentTypeEnum = pgEnum('adjustment_type', ['POSITIVE', 'NEGATIVE'])
