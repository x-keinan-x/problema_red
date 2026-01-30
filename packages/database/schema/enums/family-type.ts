import { pgEnum } from 'drizzle-orm/pg-core'

export const familyTypeEnum = pgEnum('family_type', ['FOOD', 'NON_FOOD'])
