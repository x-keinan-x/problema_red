import { BeneficiaryInput } from 'database/schema'
import { Weekday, MealType } from 'domain-clean/enums'

import { BeneficiariesFormData, getDayMealFieldName } from '../_components/edit-center-drawer/beneficiaries-schema'

export function transformBeneficiariesFormToActionParams(formData: BeneficiariesFormData, centerConfigurationId: string) {
  const beneficiaries: BeneficiaryInput = {
    centerConfigurationId,
    total: formData.total,
    men: formData.men,
    women: formData.women,
    pets: formData.pets,
    dogs: formData.dogs,
    cats: formData.cats,
    others: formData.others,
    age0to2: formData.age0to2,
    age3to5: formData.age3to5,
    age6to13: formData.age6to13,
    age14to17: formData.age14to17,
    age18to29: formData.age18to29,
    age30to59: formData.age30to59,
    age60Plus: formData.age60Plus,
  }

  const mealTypeDetails: { weekday: Weekday; mealType: MealType; quantity: number }[] = []
  
  const weekdays = Object.values(Weekday)
  const mealTypes = Object.values(MealType)
  
  for (const weekday of weekdays) {
    for (const mealType of mealTypes) {
      const fieldName = getDayMealFieldName(weekday, mealType)
      const quantity = formData[fieldName as keyof BeneficiariesFormData] as number
      
      mealTypeDetails.push({
        weekday,
        mealType,
        quantity: quantity || 0,
      })
    }
  }

  return {
    beneficiaries,
    mealTypeDetails
  }
}
