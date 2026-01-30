import { sql } from 'drizzle-orm'
import { pgTable, serial, varchar } from 'drizzle-orm/pg-core'

import { permissionEnum } from './enums/permission'

export const roleTable = pgTable('roles', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 128 }).notNull(),
  permissions: permissionEnum('permissions')
    .array()
    .notNull()
    .default(sql`'{}'`),
})

export type Role = typeof roleTable.$inferSelect
