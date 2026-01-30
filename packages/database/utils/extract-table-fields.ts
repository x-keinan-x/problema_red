import { PgTable } from 'drizzle-orm/pg-core'

export const extractTableFields = <T extends PgTable>(
  table: T,
  excludedFields: string[] = []
): string[] => {
  let thisExcludedFields = [
    'id',
    'createdAt',
    'updatedAt',
    'deletedAt',
    'deletedBy',
    'deletedReason',
  ]
  thisExcludedFields = [...thisExcludedFields, ...excludedFields]

  const columns = Object.keys(table)
  
  return columns.filter(field => !thisExcludedFields.includes(field))
}
