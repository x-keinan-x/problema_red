import { Weekday } from 'domain-clean/enums'
import { z } from 'zod'

export const getNonFoodFieldName = (familyName: string, weekday: Weekday) => {
  return `${familyName.toLowerCase()}${weekday.charAt(0).toUpperCase()}${weekday.slice(1).toLowerCase()}`
}

const generateNonFoodSchema = (familyNames: string[]) => {
  const schemaFields: Record<string, z.ZodNumber> = {}
  
  familyNames.forEach(familyName => {
    schemaFields[`${familyName}MaxBeneficiariesPerMonth`] = z.number().min(0, `${familyName}MaxBeneficiariesPerMonth requerido`)
    Object.values(Weekday).forEach(weekday => {
      const fieldName = getNonFoodFieldName(familyName, weekday)
      schemaFields[fieldName] = z.number().min(0, `${fieldName} requerido`)
    })
  })
  
  return schemaFields
}

export const nonFoodSchema = (familyNames: string[]) => {
  return z.object(generateNonFoodSchema(familyNames))
}

export type NonFoodFormData = Record<string, number>

const generateNonFoodFields = (familyNames: string[]) => {
  const fields: Record<string, number> = {}
  
  familyNames.forEach(familyName => {
    Object.values(Weekday).forEach(weekday => {
      const fieldName = getNonFoodFieldName(familyName, weekday)
      fields[fieldName] = 0
      fields[`${familyName}MaxBeneficiariesPerMonth`] = 0
    })
  })
  
  return fields
}

export const defaultNonFoodFormValues = (familyNames: string[]): NonFoodFormData => {
  return generateNonFoodFields(familyNames)
}
