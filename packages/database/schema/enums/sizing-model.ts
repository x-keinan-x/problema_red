import { pgEnum } from 'drizzle-orm/pg-core'

export const sizingModelEnum = pgEnum('sizing_model', [
  'AMERICAN',
])
