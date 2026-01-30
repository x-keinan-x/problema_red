import { Permission } from 'domain-clean/enums'
import { pgEnum } from 'drizzle-orm/pg-core'

// Build a Record<string, string> from string enum values (ignores numeric reverse-mapping)
const permissionMap = Object.values(Permission).reduce<Record<string, string>>((acc, v) => {
  if (typeof v === 'string') acc[v] = v

  return acc
}, {})

export const permissionEnum = pgEnum('permission', permissionMap)
