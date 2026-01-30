import { pgEnum } from 'drizzle-orm/pg-core'

export const unitOfMeasureEnum = pgEnum('unit_of_measure', ['UNIT', 'GRAM', 'MILLILITRE'])
