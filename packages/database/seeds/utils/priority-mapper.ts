import { Priority } from 'domain-clean/enums'

/**
 * Maps numeric priority values (0-5) to Priority enum values
 * Used for migrating existing data from smallint to enum
 */
const numericToEnumMap: Record<number, Priority> = {
  0: Priority.VERY_LOW,
  1: Priority.VERY_LOW,
  2: Priority.LOW,
  3: Priority.NORMAL,
  4: Priority.HIGH,
  5: Priority.VERY_HIGH,
}

export const mapNumericPriorityToEnum = (numericPriority: number): Priority => {
  return numericToEnumMap[numericPriority] ?? Priority.NORMAL
}

/**
 * Maps Priority enum values back to numeric values for comparison
 * Useful for sorting and business logic
 */
const enumToNumericMap: Record<Priority, number> = {
  [Priority.VERY_LOW]: 1,
  [Priority.LOW]: 2,
  [Priority.NORMAL]: 3,
  [Priority.HIGH]: 4,
  [Priority.VERY_HIGH]: 5,
}

export const mapEnumPriorityToNumeric = (priority: Priority): number => {
  return enumToNumericMap[priority] ?? 3
}
