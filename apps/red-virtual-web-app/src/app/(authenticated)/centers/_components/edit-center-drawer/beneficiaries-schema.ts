import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { AgeSegment, MealType, Weekday } from 'domain-clean/enums'
import { z } from 'zod'

export const getDayMealFieldName = (weekday: Weekday, mealType: MealType) => {
  return `${weekday.toLowerCase()}${mealType.charAt(0).toUpperCase()}${mealType.slice(1).toLowerCase()}`
}

const generateDayMealSchema = () => {
  const schemaFields: Record<string, z.ZodNumber> = {}
  
  Object.values(Weekday).forEach(weekday => {
    Object.values(MealType).forEach(mealType => {
      const fieldName = getDayMealFieldName(weekday, mealType)
      schemaFields[fieldName] = z.number().min(0, `${fieldName} requerido`)
    })
  })
  
  return schemaFields
}

export const beneficiariesSchema = z.object({
  total: z.number().min(0, 'Total beneficiarios requerido'),
  men: z.number().min(0, 'Beneficiarios hombres requerido'),
  women: z.number().min(0, 'Beneficiarios mujeres requerido'),
  pets: z.number().min(0, 'Mascotas requerido'),
  dogs: z.number().min(0, 'Perros requerido'),
  cats: z.number().min(0, 'Gatos requerido'),
  others: z.number().min(0, 'Otros beneficiarios requerido'),
  age0to2: z.number().min(0, 'Beneficiarios 0-2 años requerido'),
  age3to5: z.number().min(0, 'Beneficiarios 3-5 años requerido'),
  age6to13: z.number().min(0, 'Beneficiarios 6-13 años requerido'),
  age14to17: z.number().min(0, 'Beneficiarios 14-17 años requerido'),
  age18to29: z.number().min(0, 'Beneficiarios 18-29 años requerido'),
  age30to59: z.number().min(0, 'Beneficiarios 30-59 años requerido'),
  age60Plus: z.number().min(0, 'Beneficiarios 60+ años requerido'),
  ...generateDayMealSchema(),
})

export type BeneficiariesFormData = z.infer<typeof beneficiariesSchema>

const generateDayMealFields = () => {
  const fields: Record<string, number> = {}
  
  Object.values(Weekday).forEach(weekday => {
    Object.values(MealType).forEach(mealType => {
      const fieldName = getDayMealFieldName(weekday, mealType)
      fields[fieldName] = 0
    })
  })
  
  return fields
}

export const defaultBeneficiariesFormValues: BeneficiariesFormData = {
  total: 0,
  men: 0,
  women: 0,
  pets: 0,
  dogs: 0,
  cats: 0,
  others: 0,
  age0to2: 0,
  age3to5: 0,
  age6to13: 0,
  age14to17: 0,
  age18to29: 0,
  age30to59: 0,
  age60Plus: 0,
  ...generateDayMealFields(),
}

export const getAgeRangeFieldName = (ageSegment: AgeSegment) => {
  const ageMap: Record<AgeSegment, keyof BeneficiariesFormData> = {
    [AgeSegment.FROM_0_TO_2_YEARS]: 'age0to2',
    [AgeSegment.FROM_3_TO_5_YEARS]: 'age3to5',
    [AgeSegment.FROM_6_TO_13_YEARS]: 'age6to13',
    [AgeSegment.FROM_14_TO_17_YEARS]: 'age14to17',
    [AgeSegment.FROM_18_TO_29_YEARS]: 'age18to29',
    [AgeSegment.FROM_30_TO_59_YEARS]: 'age30to59',
    [AgeSegment.FROM_60_YEARS_AND_ABOVE]: 'age60Plus',
  }

  return ageMap[ageSegment]
}

export const transformCenterDataToBeneficiariesForm = (data: CenterWithRelations): BeneficiariesFormData => {
  const beneficiaries = data.centerConfiguration?.beneficiaries
  
  const formData: BeneficiariesFormData = {
    total: beneficiaries?.total || 0,
    men: beneficiaries?.men || 0,
    women: beneficiaries?.women || 0,
    pets: beneficiaries?.pets || 0,
    dogs: beneficiaries?.dogs || 0,
    cats: beneficiaries?.cats || 0,
    others: beneficiaries?.others || 0,
    age0to2: beneficiaries?.age0to2 || 0,
    age3to5: beneficiaries?.age3to5 || 0,
    age6to13: beneficiaries?.age6to13 || 0,
    age14to17: beneficiaries?.age14to17 || 0,
    age18to29: beneficiaries?.age18to29 || 0,
    age30to59: beneficiaries?.age30to59 || 0,
    age60Plus: beneficiaries?.age60Plus || 0,
    ...generateDayMealFields(),
  }

  if (data.centerConfiguration?.operationDays) {
    for (const operationDay of data.centerConfiguration.operationDays) {
      if (operationDay.mealTypeDetails) {
        for (const mealDetail of operationDay.mealTypeDetails) {
          const fieldName = getDayMealFieldName(operationDay.dayOfWeek, mealDetail.mealType)
          formData[fieldName as keyof BeneficiariesFormData] = mealDetail.quantity || 0
        }
      }
    }
  }

  return formData
}
